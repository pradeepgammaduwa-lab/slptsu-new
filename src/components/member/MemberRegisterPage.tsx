import { useState, type FormEvent } from 'react';
import { ArrowLeft, UserPlus, CheckCircle2, AlertCircle, ShieldCheck, IdCard, CreditCard } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { UnionLogo } from '../UnionLogo';
import { BrowserCompatBanner } from '../BrowserCompatBanner';
import type { IdentificationMethod } from '../../types';

interface MemberRegisterPageProps {
  onNavigateRoute: (path: string) => void;
}

const NIC_REGEX = /^(?:[0-9]{9}[vVxX]|[0-9]{12})$/;

export function MemberRegisterPage({ onNavigateRoute }: MemberRegisterPageProps) {
  const { submitMemberAccountRequest, memberAccountRequests } = usePortal();
  const { lang, t } = useLanguage();

  const [identificationMethod, setIdentificationMethod] = useState<IdentificationMethod>('membershipId');
  const [fullName, setFullName] = useState('');
  const [membershipId, setMembershipId] = useState('');
  const [nicNumber, setNicNumber] = useState('');
  const [email, setEmail] = useState('');
  const [workplace, setWorkplace] = useState('');
  const [telephone, setTelephone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successResult, setSuccessResult] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setFeedback({ type: 'error', text: t.auth.validationRequired });
      return;
    }

    if (identificationMethod === 'membershipId' && !membershipId.trim()) {
      setFeedback({
        type: 'error',
        text:
          lang === 'si'
            ? 'කරුණාකර සාමාජික අංකය ඇතුළත් කරන්න.'
            : lang === 'ta'
              ? 'தயவுசெய்து உறுப்பினர் எண்ணை உள்ளிடவும்.'
              : 'Please enter your membership number.',
      });
      return;
    }

    if (identificationMethod === 'nicNumber') {
      const cleanNic = nicNumber.trim();
      if (!NIC_REGEX.test(cleanNic)) {
        setFeedback({
          type: 'error',
          text:
            lang === 'si'
              ? 'වලංගු නොවන ජාතික හැඳුනුම්පත් අංකයකි. (පැරණි ක්‍රමය: අංක 9ක් සමඟ V/X හෝ නව ක්‍රමය: අංක 12ක්)'
              : lang === 'ta'
                ? 'செல்லாத தேசிய அடையாள அட்டை எண். (பழைய வடிவம்: 9 இலக்கங்கள் + V/X அல்லது புதிய வடிவம்: 12 இலக்கங்கள்)'
                : 'Invalid NIC format. (Old format: 9 digits + V/X or New format: 12 digits)',
        });
        return;
      }
    }

    if (password !== confirmPassword) {
      setFeedback({
        type: 'error',
        text:
          lang === 'si'
            ? 'මුරපද දෙක එකිනෙකට නොගැලපේ.'
            : lang === 'ta'
              ? 'கடவுச்சொற்கள் பொருந்தவில்லை.'
              : 'Passwords do not match.',
      });
      return;
    }

    if (password.length < 6) {
      setFeedback({
        type: 'error',
        text:
          lang === 'si'
            ? 'මුරපදය අවම වශයෙන් අක්ෂර 6ක්වත් තිබිය යුතුය.'
            : lang === 'ta'
              ? 'கடவுச்சொல் குறைந்தபட்சம் 6 எழுத்துக்களைக் கொண்டிருக்க வேண்டும்.'
              : 'Password must be at least 6 characters.',
      });
      return;
    }

    // Check duplicate pending requests
    const identifierToCheck = identificationMethod === 'membershipId' ? membershipId.trim() : nicNumber.trim();
    const existingReq = memberAccountRequests.find(
      (r) =>
        r.status === 'PENDING' &&
        ((r.identificationMethod === 'membershipId' && r.membershipId?.toLowerCase() === identifierToCheck.toLowerCase()) ||
          (r.identificationMethod === 'nicNumber' && r.nicNumber?.toLowerCase() === identifierToCheck.toLowerCase()))
    );

    if (existingReq) {
      setFeedback({
        type: 'error',
        text:
          lang === 'si'
            ? 'මෙම හැඳුනුම් අංකය සඳහා දැනටමත් අපේක්ෂිත ඉල්ලුම්පතක් පවතී.'
            : lang === 'ta'
              ? 'இந்த அடையாள எண்ணுக்கு ஏற்கனவே நிலுவையில் உள்ள கோரிக்கை உள்ளது.'
              : 'A pending registration request already exists for this identifier.',
      });
      return;
    }

    setSubmitting(true);
    const result = submitMemberAccountRequest({
      fullName: fullName.trim(),
      identificationMethod,
      membershipId: identificationMethod === 'membershipId' ? membershipId.trim().toUpperCase() : undefined,
      nicNumber: identificationMethod === 'nicNumber' ? nicNumber.trim().toUpperCase() : undefined,
      email: email.trim().toLowerCase(),
      workplace: workplace.trim(),
      telephone: telephone.trim(),
    });
    setSubmitting(false);

    if (result.ok) {
      setSuccessResult(true);
    } else {
      setFeedback({ type: 'error', text: result.message });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      <div className="bg-white border-b border-neutral-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigateRoute('/member/login')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-neutral-700 hover:text-[#B51224] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{t.auth.backToLogin}</span>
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
                <div className="inline-flex items-center justify-center bg-white/15 border border-white/25 text-white font-display font-extrabold tracking-wider text-xs px-3 py-1 rounded-sm">
                  {t.org.shortName}
                </div>
              </div>
              <h1 className="text-2xl font-extrabold leading-snug mb-2">
                {lang === 'si'
                  ? 'සාමාජික ගිණුම් ලියාපදිංචිය'
                  : lang === 'ta'
                    ? 'உறுப்பினர் கணக்கு பதிவு'
                    : 'Member Account Registration'}
              </h1>
              <p className="text-sm font-medium text-white/90 mb-4">{t.org.fullName}</p>
              <p className="text-xs text-white/85 leading-relaxed">
                {lang === 'si'
                  ? 'සාමාජික අංකය හෝ ජාතික හැඳුනුම්පත් අංකය (NIC) මඟින් ඔබව තහවුරු කර නව ගිණුමක් සඳහා ඉල්ලුම් කරන්න.'
                  : lang === 'ta'
                    ? 'உறுப்பினர் எண் அல்லது தேசிய அடையாள அட்டை (NIC) மூலம் உங்களை உறுதிப்படுத்திக் கணக்கிற்கு விண்ணப்பிக்கவும்.'
                    : 'Identify yourself using either your Membership Number or National Identity Card (NIC) number to request portal access.'}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15 space-y-2.5 text-xs text-white/85">
              <div className="flex items-start gap-2">
                <IdCard className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'si'
                    ? 'සාමාජික අංකය හෝ NIC අංකය අත්‍යවශ්‍යයි'
                    : lang === 'ta'
                      ? 'உறுப்பினர் எண் அல்லது NIC எண் தேவை'
                      : 'Membership ID or NIC verification required'}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {lang === 'si'
                    ? 'Admin approve අනුමැතියෙන් පසු ගිණුම සක්‍රීය වේ'
                    : lang === 'ta'
                      ? 'மத்திய நிர்வாகி ஒப்புதலுக்குப் பிறகு கணக்கு செயல்படுத்தப்படும்'
                      : 'Account activated upon central admin approval'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Registration Form Column */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B51224] mb-1">
                {t.org.shortName} · /member/register
              </p>
              <h2 className="text-xl font-bold text-[#222222]">
                {lang === 'si'
                  ? 'නව සාමාජික ගිණුම් අයදුම්පත'
                  : lang === 'ta'
                    ? 'புதிய உறுப்பினர் கணக்கு விண்ணப்பம்'
                    : 'Create New Member Account'}
              </h2>
            </div>

            <BrowserCompatBanner />

            {successResult ? (
              <div className="space-y-5 py-6">
                <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-900">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div className="space-y-1 text-xs">
                    <p className="font-bold text-sm">
                      {lang === 'si'
                        ? 'ලියාපදිංචි ඉල්ලුම්පත සාර්ථකව යොමු කරන ලදී!'
                        : lang === 'ta'
                          ? 'பதிவு கோரிக்கை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!'
                          : 'Registration Request Submitted Successfully!'}
                    </p>
                    <p className="text-emerald-800 leading-relaxed">
                      {lang === 'si'
                        ? 'ඔබගේ ගිණුම් ඉල්ලුම්පත සංගම් මූලස්ථානයේ අනුමැතිය සඳහා යොමු කර ඇත. අනුමත වූ පසු ඔබට පිවිසීමට හැකි වේ.'
                        : lang === 'ta'
                          ? 'உங்கள் கணக்கு கோரிக்கை சங்க தலைமையக ஒப்புதலுக்கு அனுப்பப்பட்டுள்ளது. ஒப்புதலுக்குப் பிறகு நீங்கள் உள்நுழையலாம்.'
                          : 'Your account registration request has been submitted for Union Headquarters approval. You will be able to sign in once approved.'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateRoute('/member/login')}
                  className="w-full bg-[#B51224] hover:bg-[#800D1B] text-white text-xs font-semibold py-3 px-4 rounded-sm transition-colors cursor-pointer"
                >
                  {t.auth.backToLogin}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Identification Method Selection (Radio / Tabs) */}
                <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-sm space-y-2">
                  <label className="block text-xs font-semibold text-[#222222]">
                    {lang === 'si'
                      ? 'හඳුනාගැනීමේ ක්‍රමය තෝරන්න (Select Identification Method):'
                      : lang === 'ta'
                        ? 'அடையாள முறையைத் தேர்ந்தெடுக்கவும்:'
                        : 'Select Identification Method:'}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label
                      className={`flex items-center gap-2 p-2.5 rounded-sm border cursor-pointer text-xs font-medium transition-colors ${
                        identificationMethod === 'membershipId'
                          ? 'bg-[#B51224]/10 border-[#B51224] text-[#800D1B] font-bold'
                          : 'bg-white border-neutral-300 text-neutral-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="identificationMethod"
                        value="membershipId"
                        checked={identificationMethod === 'membershipId'}
                        onChange={() => setIdentificationMethod('membershipId')}
                        className="text-[#B51224] focus:ring-[#B51224]"
                      />
                      <span>
                        {lang === 'si'
                          ? 'සාමාජික අංකය (Membership No)'
                          : lang === 'ta'
                            ? 'உறுப்பினர் எண்'
                            : 'Membership Number'}
                      </span>
                    </label>

                    <label
                      className={`flex items-center gap-2 p-2.5 rounded-sm border cursor-pointer text-xs font-medium transition-colors ${
                        identificationMethod === 'nicNumber'
                          ? 'bg-[#B51224]/10 border-[#B51224] text-[#800D1B] font-bold'
                          : 'bg-white border-neutral-300 text-neutral-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="identificationMethod"
                        value="nicNumber"
                        checked={identificationMethod === 'nicNumber'}
                        onChange={() => setIdentificationMethod('nicNumber')}
                        className="text-[#B51224] focus:ring-[#B51224]"
                      />
                      <span>
                        {lang === 'si'
                          ? 'ජාතික හැඳුනුම්පත (NIC Number)'
                          : lang === 'ta'
                            ? 'தேசிய அடையாள அட்டை'
                            : 'NIC Number'}
                      </span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#222222] mb-1">
                    {lang === 'si' ? 'සම්පූර්ණ නම' : lang === 'ta' ? 'முழு பெயர்' : 'Full Name'} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="A.B.C. Perera"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                  />
                </div>

                {/* Conditional Identifier Field */}
                {identificationMethod === 'membershipId' ? (
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      {lang === 'si' ? 'සාමාජික අංකය' : lang === 'ta' ? 'உறுப்பினர் எண்' : 'Membership Number'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={membershipId}
                      onChange={(e) => setMembershipId(e.target.value)}
                      placeholder="SLPTSU-2026-001"
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      {lang === 'si' ? 'ජාතික හැඳුනුම්පත් අංකය (NIC)' : lang === 'ta' ? 'தேசிய அடையாள அட்டை எண்' : 'NIC Number'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={nicNumber}
                      onChange={(e) => setNicNumber(e.target.value)}
                      placeholder="901234567V or 199012345678"
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      {lang === 'si'
                        ? 'පැරණි (අංක 9 + V/X) හෝ නව (අංක 12) ආකෘතිය පිළිගනී.'
                        : 'Accepted formats: 9 digits + V/X or 12 digits.'}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      {t.auth.emailLabel} *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="officer@postal.gov.lk"
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      {lang === 'si' ? 'දුරකථන අංකය' : lang === 'ta' ? 'தொலைபேசி எண்' : 'Contact Number'}
                    </label>
                    <input
                      type="text"
                      value={telephone}
                      onChange={(e) => setTelephone(e.target.value)}
                      placeholder="0712345678"
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#222222] mb-1">
                    {lang === 'si' ? 'සේවා ස්ථානය / තැපැල් කාර්යාලය' : lang === 'ta' ? 'பணிபுரியும் இடம்' : 'Workplace / Post Office'}
                  </label>
                  <input
                    type="text"
                    value={workplace}
                    onChange={(e) => setWorkplace(e.target.value)}
                    placeholder="Colombo Central Post Office"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      {t.auth.passwordLabel} *
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#222222] mb-1">
                      {lang === 'si' ? 'මුරපදය තහවුරු කරන්න' : lang === 'ta' ? 'கடவுச்சொல்லை உறுதிப்படுத்தவும்' : 'Confirm Password'} *
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-sm focus:outline-none focus:border-[#B51224]"
                    />
                  </div>
                </div>

                {feedback && (
                  <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-sm text-xs text-amber-900">
                    <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>{feedback.text}</span>
                  </div>
                )}

                <div className="pt-2 flex items-center gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#B51224] hover:bg-[#800D1B] text-white text-sm font-semibold py-2.5 px-4 rounded-sm transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <UserPlus className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? lang === 'si'
                          ? 'යොමු කරමින්...'
                          : 'Submitting...'
                        : lang === 'si'
                          ? 'ලියාපදිංචි වීමට ඉල්ලුම් කරන්න'
                          : 'Submit Account Request'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigateRoute('/member/login')}
                    className="px-4 py-2.5 text-xs font-semibold text-neutral-700 border border-neutral-300 rounded-sm cursor-pointer"
                  >
                    {t.auth.backToLogin}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
