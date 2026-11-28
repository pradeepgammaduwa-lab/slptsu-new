import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  IdCard,
  ShieldCheck,
  AlertCircle,
  UserCheck,
  KeyRound,
  CheckCircle2,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { useLanguage } from '../../context/LanguageContext';
import { requestPasswordReset } from '../../services/firebaseAuthService';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { UnionLogo } from '../UnionLogo';
import { BrowserCompatBanner } from '../BrowserCompatBanner';

interface MemberLoginPageProps {
  onNavigateRoute: (path: string) => void;
}

export function MemberLoginPage({ onNavigateRoute }: MemberLoginPageProps) {
  const { members, firebaseConnected, loginMemberFirebase, loginMemberDemo } = usePortal();
  const { t, lang } = useLanguage();
  const eligibleMembers = members.filter((m) => m.portalAccountEnabled);

  const [selectedMemberId, setSelectedMemberId] = useState<string>(eligibleMembers[0]?.id ?? '');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resetMode, setResetMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  const handleDemoLogin = () => {
    if (!selectedMemberId) return;
    loginMemberDemo(selectedMemberId);
    onNavigateRoute('/member/dashboard');
  };

  const handleUnifiedLogin = async (e: FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setFeedback({ type: 'error', text: t.auth.validationRequired });
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    const res = await loginMemberFirebase(identifier, password);
    setSubmitting(false);

    if (res.ok) {
      onNavigateRoute('/member/dashboard');
    } else {
      setFeedback({ type: 'error', text: res.message });
    }
  };

  const handlePasswordReset = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const res = await requestPasswordReset(resetEmail);
    setSubmitting(false);
    setFeedback({ type: res.ok ? 'success' : 'error', text: res.message });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <div className="bg-white border-b border-neutral-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigateRoute('/')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-700 hover:text-[#B51224] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">{t.nav.returnPublic}</span>
        </button>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => onNavigateRoute('/admin/login')}
            className="text-xs font-semibold text-[#800D1B] hover:underline whitespace-nowrap cursor-pointer"
          >
            {t.nav.adminPortal}
          </button>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 bg-white border border-neutral-200 rounded-sm overflow-hidden shadow-sm">
          {/* Left Identity Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#800D1B] via-[#6B0B17] to-[#222222] text-white p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <UnionLogo size="lg" variant="dark" />
                <div className="inline-flex items-center justify-center bg-white/15 border border-white/25 text-white font-display font-extrabold tracking-wider text-sm px-3 py-1 rounded-sm">
                  {t.org.shortName}
                </div>
              </div>
              <h1 className="text-2xl font-extrabold leading-snug mb-2">
                {t.auth.memberLoginTitle}
              </h1>
              <p className="text-sm font-medium text-white/90 mb-4">{t.org.fullName}</p>
              <p className="text-xs text-white/80 leading-relaxed">{t.auth.memberLoginSubtitle}</p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-2.5 text-xs text-white/85">
              <div className="flex items-start gap-2">
                <IdCard className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.auth.dualLoginHint}</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.auth.noPublicRegistration}</span>
              </div>
              <div className="pt-2 text-[11px] font-mono text-white/75">
                {firebaseConnected ? `● ${t.auth.firebaseConnected}` : `○ ${t.auth.demoModeActive}`}
              </div>
            </div>
          </div>

          {/* Right Unified Dual Login Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B51224] mb-1">
                {t.member.portalTitle} · /member/login
              </p>
              <h2 className="text-xl font-bold text-[#222222]">
                {resetMode ? t.auth.resetPasswordTitle : t.auth.memberLoginTitle}
              </h2>
            </div>

            <BrowserCompatBanner />

            {resetMode ? (
              <form onSubmit={handlePasswordReset} className="space-y-4">
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {t.auth.resetPasswordDesc}
                </p>
                <div>
                  <label
                    htmlFor="member-reset-email"
                    className="block text-xs font-semibold text-[#222222] mb-1"
                  >
                    {t.auth.emailLabel}
                  </label>
                  <input
                    id="member-reset-email"
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="member@domain.lk"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                  />
                </div>
                {feedback && (
                  <div
                    className={`flex items-start gap-2 p-3 rounded-sm text-xs border ${
                      feedback.type === 'success'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    {feedback.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold py-2.5 px-4 rounded-sm cursor-pointer disabled:opacity-60"
                  >
                    {t.auth.sendResetBtn}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setResetMode(false);
                      setFeedback(null);
                    }}
                    className="px-4 py-2.5 text-xs font-semibold text-neutral-700 border border-neutral-300 rounded-sm cursor-pointer"
                  >
                    {t.auth.backToLogin}
                  </button>
                </div>
              </form>
            ) : (
              <>
                {/* Unified Dual Member Login (Membership Number OR Email Address -> Same Firebase UID) */}
                <form onSubmit={handleUnifiedLogin} className="space-y-3">
                  <div>
                    <label
                      htmlFor="member-id-input"
                      className="block text-xs font-semibold text-[#222222] mb-1"
                    >
                      {t.auth.identifierLabel}
                    </label>
                    <input
                      id="member-id-input"
                      type="text"
                      autoComplete="username"
                      placeholder={t.auth.identifierPlaceholder}
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label
                        htmlFor="member-pass-input"
                        className="block text-xs font-semibold text-[#222222]"
                      >
                        {t.auth.passwordLabel}
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setResetMode(true);
                          setFeedback(null);
                        }}
                        className="text-[11px] font-semibold text-[#B51224] hover:underline cursor-pointer"
                      >
                        {t.auth.forgotPassword}
                      </button>
                    </div>
                    <input
                      id="member-pass-input"
                      type="password"
                      autoComplete="current-password"
                      placeholder={t.auth.passwordPlaceholder}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>

                  {feedback && (
                    <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-sm text-xs text-amber-900">
                      <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                      <span>{feedback.text}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-sm font-semibold py-2.5 px-4 rounded-sm transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <KeyRound className="w-4 h-4" aria-hidden="true" />
                    <span>{submitting ? t.auth.signingInBtn : t.auth.signInBtn}</span>
                  </button>

                  <div className="pt-2 text-center">
                    <span className="text-xs text-neutral-600">
                      {lang === 'si'
                        ? 'සාමාජික ගිණුමක් නොමැතිද?'
                        : lang === 'ta'
                          ? 'கணக்கு இல்லையா?'
                          : "Don't have an account?"}{' '}
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigateRoute('/member/register')}
                      className="text-xs font-bold text-[#B51224] hover:underline cursor-pointer"
                    >
                      {lang === 'si'
                        ? 'නව ගිණුමක් සාදාගන්න'
                        : lang === 'ta'
                          ? 'புதிய கணக்கை உருவாக்கவும்'
                          : 'Create New Account'}
                    </button>
                  </div>
                </form>

                {/* Clearly Identified Demo Preview Mode Launcher */}
                <div className="pt-5 border-t border-neutral-200 space-y-3">
                  <div className="p-3.5 bg-[#F5F5F5] border border-neutral-300 rounded-sm text-xs text-neutral-700 leading-relaxed">
                    <p className="font-semibold text-[#222222] mb-0.5">
                      {t.auth.demoBannerTitle}
                    </p>
                    <p>{t.auth.demoBannerDesc}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <select
                      id="demo-member-select"
                      aria-label="Select Eligible Member Demo Account"
                      value={selectedMemberId}
                      onChange={(e) => setSelectedMemberId(e.target.value)}
                      className="flex-1 px-3 py-2 text-xs border border-neutral-300 rounded-sm bg-white focus:outline-none focus:border-[#B51224]"
                    >
                      {eligibleMembers.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.membershipId} — {m.fullName} ({m.district})
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={handleDemoLogin}
                      className="inline-flex items-center justify-center gap-1.5 border border-[#B51224] text-[#B51224] hover:bg-[#B51224] hover:text-white text-xs font-semibold py-2 px-4 rounded-sm transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.auth.demoQuickEnter}</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
