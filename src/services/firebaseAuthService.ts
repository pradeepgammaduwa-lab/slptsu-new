import {
  signInWithEmailAndPassword,
  signInWithCustomToken,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  User,
} from 'firebase/auth';
import { httpsCallable } from 'firebase/functions';
import { auth, functions, isFirebaseConfigured, firebaseInitError } from '../firebase';
import { checkFirebaseBrowserCompatibility } from '../utils/browserCompat';

export interface DualLoginResult {
  ok: boolean;
  user?: User;
  method?: 'email' | 'membership_number' | 'google';
  errorCode?:
    | 'NOT_CONFIGURED'
    | 'BROWSER_UNSUPPORTED'
    | 'INVALID_CREDENTIALS'
    | 'RATE_LIMITED'
    | 'PROVIDER_DISABLED'
    | 'FUNCTION_UNAVAILABLE'
    | 'UNKNOWN';
  message: string;
}

/**
 * Normalizes SLPTSU membership numbers consistently across client & Cloud Functions.
 * Strips surrounding spaces and uppercases e.g. " slptsu-2024-00101 " -> "SLPTSU-2024-00101".
 */
export function normalizeMembershipNumber(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function isEmailIdentifier(identifier: string): boolean {
  return identifier.trim().includes('@');
}

/**
 * Unified secure Member Login supporting BOTH:
 * 1) Email Address + Password -> Firebase Auth signInWithEmailAndPassword
 * 2) Membership Number + Password -> Server-side Cloud Function `loginWithMembershipNumber`
 *    returning a Firebase Auth custom token (never exposes email, never queries Firestore client-side).
 * Both methods resolve to the exact same Firebase UID.
 */
export async function signInWithMembershipOrEmail(
  identifierRaw: string,
  password: string
): Promise<DualLoginResult> {
  const compat = checkFirebaseBrowserCompatibility();
  if (!compat.authSupported) {
    return {
      ok: false,
      errorCode: 'BROWSER_UNSUPPORTED',
      message:
        'This browser does not support required security features for sign-in (Web Crypto, Fetch, or Browser Storage). Please use an updated Chrome, Edge, Firefox, or Safari browser.',
    };
  }

  if (!isFirebaseConfigured || !auth) {
    return {
      ok: false,
      errorCode: firebaseInitError ? 'BROWSER_UNSUPPORTED' : 'NOT_CONFIGURED',
      message:
        firebaseInitError ||
        'Firebase Authentication is not configured for this environment.',
    };
  }

  const identifier = identifierRaw.trim();
  if (!identifier || !password) {
    return {
      ok: false,
      errorCode: 'INVALID_CREDENTIALS',
      message: 'Please enter your Membership Number or Email Address and Password.',
    };
  }

  // Path A: Email Address + Password (Direct Firebase Authentication)
  if (isEmailIdentifier(identifier)) {
    try {
      const credential = await signInWithEmailAndPassword(
        auth,
        identifier.toLowerCase(),
        password
      );
      return {
        ok: true,
        user: credential.user,
        method: 'email',
        message: 'Authenticated successfully.',
      };
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/too-many-requests') {
        return {
          ok: false,
          errorCode: 'RATE_LIMITED',
          message: 'Too many unsuccessful sign-in attempts. Please wait before trying again.',
        };
      }
      if (code === 'auth/operation-not-allowed') {
        return {
          ok: false,
          errorCode: 'PROVIDER_DISABLED',
          message:
            'Email/Password authentication is not yet enabled in the Firebase Console for this project.',
        };
      }
      if (
        code === 'auth/web-storage-unsupported' ||
        code === 'auth/operation-not-supported-in-this-environment'
      ) {
        return {
          ok: false,
          errorCode: 'BROWSER_UNSUPPORTED',
          message:
            'Browser storage or security features required for sign-in are disabled in this browser. Enable cookies/storage or use a standard updated browser.',
        };
      }
      // Generic message to prevent account enumeration
      return {
        ok: false,
        errorCode: 'INVALID_CREDENTIALS',
        message: 'Invalid credentials. Please verify your login details and try again.',
      };
    }
  }

  // Path B: Membership Number + Password (Server-side Cloud Function resolution)
  if (!functions) {
    return {
      ok: false,
      errorCode: 'FUNCTION_UNAVAILABLE',
      message:
        'Membership Number authentication requires the deployed Firebase Cloud Function.',
    };
  }

  const normalizedMembershipId = normalizeMembershipNumber(identifier);
  try {
    const callable = httpsCallable<
      { membershipNumber: string; password: string },
      { customToken: string }
    >(functions, 'loginWithMembershipNumber');

    const response = await callable({
      membershipNumber: normalizedMembershipId,
      password,
    });

    if (!response.data?.customToken) {
      return {
        ok: false,
        errorCode: 'INVALID_CREDENTIALS',
        message: 'Invalid credentials. Please verify your login details and try again.',
      };
    }

    const credential = await signInWithCustomToken(auth, response.data.customToken);
    return {
      ok: true,
      user: credential.user,
      method: 'membership_number',
      message: 'Authenticated successfully.',
    };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    if (code.includes('resource-exhausted')) {
      return {
        ok: false,
        errorCode: 'RATE_LIMITED',
        message: 'Too many unsuccessful sign-in attempts. Please wait before trying again.',
      };
    }
    if (
      code.includes('not-found') ||
      code.includes('unavailable') ||
      code.includes('internal') ||
      code === 'functions/internal'
    ) {
      return {
        ok: false,
        errorCode: 'FUNCTION_UNAVAILABLE',
        message:
          'Server-side Membership Number login requires deploying the Cloud Functions package (/functions) to Firebase.',
      };
    }
    // Generic message prevents account enumeration
    return {
      ok: false,
      errorCode: 'INVALID_CREDENTIALS',
      message: 'Invalid credentials. Please verify your login details and try again.',
    };
  }
}

export async function signInWithGoogleCentralAdmin(): Promise<DualLoginResult> {
  const compat = checkFirebaseBrowserCompatibility();
  if (!compat.authSupported) {
    return {
      ok: false,
      errorCode: 'BROWSER_UNSUPPORTED',
      message:
        'This browser does not support required security features for Google Sign-In. Please use an updated Chrome, Edge, Firefox, or Safari browser.',
    };
  }
  if (!isFirebaseConfigured || !auth) {
    return {
      ok: false,
      errorCode: firebaseInitError ? 'BROWSER_UNSUPPORTED' : 'NOT_CONFIGURED',
      message: firebaseInitError || 'Firebase Authentication is not configured.',
    };
  }
  try {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const credential = await signInWithPopup(auth, provider);
    return {
      ok: true,
      user: credential.user,
      method: 'google',
      message: 'Signed in via Google Authentication.',
    };
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code || '';
    if (code === 'auth/popup-blocked') {
      return {
        ok: false,
        errorCode: 'BROWSER_UNSUPPORTED',
        message:
          'Sign-in popup was blocked by your browser. Please allow popups for this site or sign in with your official Admin Email and Password.',
      };
    }
    if (
      code === 'auth/operation-not-supported-in-this-environment' ||
      code === 'auth/web-storage-unsupported'
    ) {
      return {
        ok: false,
        errorCode: 'BROWSER_UNSUPPORTED',
        message:
          'This browser environment does not support Google popup authentication (cookies or Web Storage may be blocked). Please enable cookies or use an updated standard browser.',
      };
    }
    return {
      ok: false,
      errorCode: 'INVALID_CREDENTIALS',
      message: 'Google Sign-In was cancelled or could not be completed.',
    };
  }
}

export async function requestPasswordReset(email: string): Promise<{
  ok: boolean;
  message: string;
}> {
  if (!isFirebaseConfigured || !auth) {
    return {
      ok: false,
      message: 'Firebase Authentication is not connected.',
    };
  }
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !cleanEmail.includes('@')) {
    return {
      ok: false,
      message: 'Please enter a valid registered email address.',
    };
  }
  try {
    await sendPasswordResetEmail(auth, cleanEmail);
    // Generic message avoids email enumeration
    return {
      ok: true,
      message:
        'If an account exists for that email address, a password reset link has been sent.',
    };
  } catch {
    return {
      ok: true,
      message:
        'If an account exists for that email address, a password reset link has been sent.',
    };
  }
}

export async function requestEmailVerification(): Promise<{
  ok: boolean;
  message: string;
}> {
  if (!auth?.currentUser) {
    return { ok: false, message: 'No authenticated Firebase session.' };
  }
  try {
    await sendEmailVerification(auth.currentUser);
    return {
      ok: true,
      message: 'Verification email dispatched to your registered address.',
    };
  } catch {
    return {
      ok: false,
      message: 'Unable to send verification email right now. Please try again later.',
    };
  }
}

export async function signOutFirebase(): Promise<void> {
  if (auth?.currentUser) {
    await signOut(auth);
  }
}
