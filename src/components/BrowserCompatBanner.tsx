import { AlertTriangle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { firebaseInitError } from '../firebase';
import {
  checkFirebaseBrowserCompatibility,
  getLocalizedCompatNotice,
} from '../utils/browserCompat';

/**
 * Displays a clear security/browser compatibility notice ONLY when required
 * browser features for Firebase Authentication are missing or blocked, or if
 * Firebase SDK initialization failed in an unsupported browser environment.
 * Renders nothing on supported browsers.
 */
export function BrowserCompatBanner() {
  const { lang } = useLanguage();
  const report = checkFirebaseBrowserCompatibility();

  const hasIssue = !report.authSupported || report.warnings.length > 0 || Boolean(firebaseInitError);
  if (!hasIssue) return null;

  const isBlocking = !report.authSupported || Boolean(firebaseInitError);
  const localized = getLocalizedCompatNotice(lang, report);

  return (
    <div
      role="alert"
      className={`p-3.5 rounded-sm border text-xs leading-relaxed ${
        isBlocking
          ? 'bg-red-50 border-red-300 text-red-950'
          : 'bg-amber-50 border-amber-300 text-amber-950'
      }`}
    >
      <div className="flex items-start gap-2.5">
        <AlertTriangle
          className={`w-4 h-4 shrink-0 mt-0.5 ${isBlocking ? 'text-[#B51224]' : 'text-amber-700'}`}
          aria-hidden="true"
        />
        <div className="space-y-1">
          <p className="font-bold">{localized.title}</p>
          <p>{localized.body}</p>
          {firebaseInitError && (
            <p className="font-mono text-[11px] opacity-85 pt-0.5">
              {firebaseInitError}
            </p>
          )}
          {report.blockers.length > 0 && (
            <ul className="list-disc pl-4 pt-1 space-y-0.5 text-[11px]">
              {report.blockers.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          )}
          {report.blockers.length === 0 && report.warnings.length > 0 && (
            <ul className="list-disc pl-4 pt-1 space-y-0.5 text-[11px]">
              {report.warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
