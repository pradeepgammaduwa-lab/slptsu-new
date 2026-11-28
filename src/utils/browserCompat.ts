import type { LanguageCode } from '../types';

/* --------------------------------------------------------------------------
 * 1. Minimal, Safe Runtime Polyfills (runs before React / Firebase boot)
 * -------------------------------------------------------------------------- */
(function applySafePolyfills() {
  try {
    // globalThis fallback for Safari < 12.1 / Chrome < 71
    if (typeof globalThis === 'undefined' && typeof window !== 'undefined') {
      (window as unknown as Record<string, unknown>).globalThis = window;
    }

    // String.prototype.replaceAll fallback for Chrome < 85 / Safari < 13.1 / Firefox < 77
    const stringProto = String.prototype as unknown as Record<string, unknown>;
    if (typeof stringProto.replaceAll !== 'function') {
      Object.defineProperty(String.prototype, 'replaceAll', {
        value: function replaceAll(
          search: string | RegExp,
          replacement: string | ((substring: string, ...args: unknown[]) => string)
        ): string {
          const str = String(this);
          if (search instanceof RegExp) {
            if (!search.global) {
              throw new TypeError('replaceAll must be called with a global RegExp');
            }
            return str.replace(search, replacement as string);
          }
          const needle = String(search);
          if (needle === '') {
            const rep = typeof replacement === 'function' ? replacement('', 0, str) : String(replacement);
            return rep + str.split('').join(rep) + rep;
          }
          if (typeof replacement === 'function') {
            return str.split(needle).reduce((acc, part, idx) => {
              if (idx === 0) return part;
              return acc + replacement(needle, idx, str) + part;
            }, '');
          }
          return str.split(needle).join(String(replacement));
        },
        configurable: true,
        writable: true,
      });
    }

    // Object.hasOwn fallback for Chrome < 93 / Safari < 15.4 / Firefox < 92
    const objectCtor = Object as unknown as Record<string, unknown>;
    if (typeof objectCtor.hasOwn !== 'function') {
      Object.defineProperty(Object, 'hasOwn', {
        value: function hasOwn(obj: object, prop: PropertyKey): boolean {
          if (obj == null) {
            throw new TypeError('Cannot convert undefined or null to object');
          }
          return Object.prototype.hasOwnProperty.call(Object(obj), prop);
        },
        configurable: true,
        writable: true,
      });
    }

    // Array.prototype.at fallback for Chrome < 92 / Safari < 15.4 / Firefox < 90
    const arrayProto = Array.prototype as unknown as Record<string, unknown>;
    if (typeof arrayProto.at !== 'function') {
      Object.defineProperty(Array.prototype, 'at', {
        value: function at<T>(this: T[], index: number): T | undefined {
          const len = this.length;
          const relative = Math.trunc(Number(index)) || 0;
          const k = relative >= 0 ? relative : len + relative;
          if (k < 0 || k >= len) return undefined;
          return this[k];
        },
        configurable: true,
        writable: true,
      });
    }
  } catch {
    // Never block app boot if a restricted environment freezes prototypes
  }
})();

/* --------------------------------------------------------------------------
 * 2. Cross-Browser DOM, Scrolling & Feature Detection Helpers
 * -------------------------------------------------------------------------- */
let cachedPassiveSupport: boolean | null = null;

export function supportsPassiveEvents(): boolean {
  if (cachedPassiveSupport !== null) return cachedPassiveSupport;
  cachedPassiveSupport = false;
  if (typeof window === 'undefined') return false;
  try {
    const opts = Object.defineProperty({}, 'passive', {
      get() {
        cachedPassiveSupport = true;
        return true;
      },
    });
    const noop = () => {};
    window.addEventListener('testPassiveCheck', noop, opts);
    window.removeEventListener('testPassiveCheck', noop, opts);
  } catch {
    cachedPassiveSupport = false;
  }
  return cachedPassiveSupport;
}

export function safeGetScrollY(): number {
  if (typeof window === 'undefined') return 0;
  if (typeof window.scrollY === 'number') return window.scrollY;
  if (typeof window.pageYOffset === 'number') return window.pageYOffset;
  return document.documentElement?.scrollTop || document.body?.scrollTop || 0;
}

export function safeScrollToTop(smooth = false): void {
  if (typeof window === 'undefined') return;
  try {
    if (smooth && !prefersReducedMotion()) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  } catch {
    try {
      window.scrollTo(0, 0);
    } catch {
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
    }
  }
}

export function safeScrollIntoView(element: HTMLElement | null): void {
  if (!element) return;
  try {
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    element.scrollIntoView({ behavior, block: 'start' });
  } catch {
    try {
      element.scrollIntoView(true);
    } catch {
      // Ignore on unsupported legacy environments
    }
  }
}

export function safeHistoryPush(path: string): void {
  try {
    if (typeof window !== 'undefined' && window.history && typeof window.history.pushState === 'function') {
      window.history.pushState({}, '', path);
    }
  } catch {
    // Graceful degradation if History API is restricted (e.g. sandboxed frames)
  }
}

export function safeHistoryReplace(path: string): void {
  try {
    if (typeof window !== 'undefined' && window.history && typeof window.history.replaceState === 'function') {
      window.history.replaceState({}, '', path);
    }
  } catch {
    // Graceful degradation
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

export function supportsCssTransitions(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const style = document.documentElement?.style;
    if (!style) return false;
    return (
      'transition' in style ||
      'webkitTransition' in (style as unknown as Record<string, unknown>) ||
      'MozTransition' in (style as unknown as Record<string, unknown>)
    );
  } catch {
    return false;
  }
}

/* --------------------------------------------------------------------------
 * 3. Firebase & Authentication Security Browser Compatibility Check
 *    Never bypasses authentication security — surfaces clear diagnostics.
 * -------------------------------------------------------------------------- */
export interface BrowserCompatReport {
  authSupported: boolean;
  blockers: string[];
  warnings: string[];
}

function isWebStorageUsable(kind: 'localStorage' | 'sessionStorage'): boolean {
  try {
    if (typeof window === 'undefined' || !window[kind]) return false;
    const key = '__slptsu_compat_probe__';
    window[kind].setItem(key, '1');
    window[kind].removeItem(key);
    return true;
  } catch {
    return false;
  }
}

export function checkFirebaseBrowserCompatibility(): BrowserCompatReport {
  const blockers: string[] = [];
  const warnings: string[] = [];

  if (typeof window === 'undefined') {
    return { authSupported: true, blockers, warnings };
  }

  if (typeof Promise === 'undefined' || typeof fetch !== 'function') {
    blockers.push('Modern JavaScript networking (Promise / Fetch API) is not supported.');
  }

  const hasWebCrypto =
    typeof window.crypto !== 'undefined' &&
    (typeof window.crypto.getRandomValues === 'function' ||
      typeof window.crypto.subtle !== 'undefined');
  if (!hasWebCrypto) {
    blockers.push('Browser cryptographic security APIs (Web Crypto) are unavailable.');
  }

  const hasSessionStorage = isWebStorageUsable('sessionStorage');
  const hasLocalStorage = isWebStorageUsable('localStorage');
  const hasIndexedDb = (() => {
    try {
      return typeof window.indexedDB !== 'undefined' && window.indexedDB !== null;
    } catch {
      return false;
    }
  })();

  if (!hasIndexedDb && !hasLocalStorage && !hasSessionStorage) {
    blockers.push(
      'Browser storage (IndexedDB / Web Storage) is disabled or blocked. Secure sign-in sessions cannot be established.'
    );
  } else if (!hasIndexedDb) {
    warnings.push(
      'IndexedDB is restricted in this browser mode (e.g., strict private browsing). Some offline or persistent sign-in features may be limited.'
    );
  }

  if (typeof navigator !== 'undefined' && navigator.cookieEnabled === false) {
    warnings.push(
      'Browser cookies are disabled. Google Sign-In and secure authentication redirects may not work reliably.'
    );
  }

  return {
    authSupported: blockers.length === 0,
    blockers,
    warnings,
  };
}

export function getLocalizedCompatNotice(
  lang: LanguageCode,
  report: BrowserCompatReport
): { title: string; body: string } {
  if (!report.authSupported) {
    if (lang === 'si') {
      return {
        title: 'බ්‍රවුසර ආරක්ෂක අනුකූලතා දැනුම්දීම',
        body: 'ආරක්ෂිත පිවිසුම සඳහා අවශ්‍ය බ්‍රවුසර පහසුකම් (Web Crypto, Fetch හෝ Storage) මෙම බ්‍රවුසරයේ සහාය නොදක්වයි හෝ අවහිර කර ඇත. කරුණාකර Google Chrome, Microsoft Edge, Mozilla Firefox හෝ Apple Safari හි යාවත්කාලීන අනුවාදයක් භාවිතා කරන්න. වැඩිදුර සහාය සඳහා සංගම් මූලස්ථානය අමතන්න.',
      };
    }
    if (lang === 'ta') {
      return {
        title: 'உலாவி பாதுகாப்பு இணக்க அறிவிப்பு',
        body: 'பாதுகாப்பான உள்நுழைவுக்குத் தேவையான உலாவி வசதிகள் (Web Crypto, Fetch அல்லது Storage) இந்த உலாவியில் ஆதரிக்கப்படவில்லை அல்லது தடுக்கப்பட்டுள்ளன. தயவுசெய்து புதுப்பிக்கப்பட்ட Google Chrome, Microsoft Edge, Mozilla Firefox அல்லது Apple Safari உலாவியைப் பயன்படுத்தவும். உதவிக்கு சங்க தலைமையகத்தைத் தொடர்பு கொள்ளவும்.',
      };
    }
    return {
      title: 'Browser Security Compatibility Notice',
      body: 'This browser does not support or has blocked required security features (Web Crypto, Fetch, or Storage) needed for secure authentication. Please use an updated version of Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari, or contact Union Headquarters for assistance.',
    };
  }

  if (lang === 'si') {
    return {
      title: 'බ්‍රවුසර සැකසුම් අවවාදය',
      body: 'ඔබගේ බ්‍රවුසරයේ Cookies හෝ Storage සීමා කර ඇති බැවින් ආරක්ෂිත පිවිසුම් සැසිය සීමා විය හැක. පෞද්ගලික පිරික්සුම් ප්‍රකාරය (Private Mode) ක්‍රියාවිරහිත කිරීම හෝ යාවත්කාලීන බ්‍රවුසරයක් භාවිතා කිරීම නිර්දේශ කෙරේ.',
    };
  }
  if (lang === 'ta') {
    return {
      title: 'உலாவி அமைப்பு எச்சரிக்கை',
      body: 'உங்கள் உலாவியில் Cookies அல்லது Storage கட்டுப்படுத்தப்பட்டுள்ளதால் பாதுகாப்பான உள்நுழைவு வரையறுக்கப்படலாம். தனியார் உலாவலை (Private Mode) நிறுத்தவும் அல்லது புதுப்பிக்கப்பட்ட உலாவியைப் பயன்படுத்தவும்.',
    };
  }
  return {
    title: 'Browser Privacy / Storage Notice',
    body: 'Cookies or browser storage appear restricted in this session (such as strict Private Browsing). Authentication persistence or Google Sign-In may be limited unless cookies and storage are allowed.',
  };
}
