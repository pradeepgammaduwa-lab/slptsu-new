import { ArrowLeft, Construction, Sparkles, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../LanguageSwitcher';
import { UnionLogo } from '../UnionLogo';

interface MemberRegisterPageProps {
  onNavigateRoute: (path: string) => void;
}

export function MemberRegisterPage({ onNavigateRoute }: MemberRegisterPageProps) {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col">
      {/* Top Bar */}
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

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl bg-white border border-neutral-200 rounded-sm overflow-hidden shadow-xl">
          {/* Header Banner with SLPTSU colors */}
          <div className="bg-gradient-to-r from-[#800D1B] via-[#9D1020] to-[#800D1B] text-white p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <Construction className="w-48 h-48 text-white" />
            </div>

            <div className="flex justify-center mb-4">
              <div className="p-3 bg-white/15 border border-white/25 rounded-full backdrop-blur-xs">
                <UnionLogo size="md" variant="dark" />
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-amber-500/90 text-neutral-900 font-bold text-xs px-3.5 py-1 rounded-sm uppercase tracking-wider mb-3 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Coming Soon / සංවර්ධනය වෙමින් පවතී</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
              සාමාජික ලියාපදිංචිය
            </h1>
            <p className="text-sm text-white/90 font-medium">
              ශ්‍රී ලංකා තැපැල් හා විදුලි සංදේශ සේවා සංගමය — SLPTSU
            </p>
          </div>

          {/* Under Construction Notice Card */}
          <div className="p-8 sm:p-10 space-y-6 text-center">
            <div className="w-16 h-16 bg-[#800D1B]/10 rounded-full flex items-center justify-center mx-auto text-[#800D1B]">
              <Construction className="w-8 h-8 animate-pulse" />
            </div>

            <div className="space-y-4 max-w-lg mx-auto">
              <h2 className="text-lg sm:text-xl font-bold text-[#222222]">
                මෙම පහසුකම මේ වන විට සංවර්ධනය කරමින් පවතී.
              </h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                අපගේ සාමාජිකයන් වෙත වඩාත් පහසු සහ කාර්යක්ෂම ඩිජිටල් සේවාවක් ලබාදීමේ අරමුණින් සාමාජික පිවිසුම් හා ලියාපදිංචි පද්ධතිය වැඩිදියුණු කරමින් පවතී.
              </p>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-sm text-xs text-amber-900 font-medium leading-relaxed">
                <ShieldAlert className="w-4 h-4 text-amber-700 mx-auto mb-1.5" />
                මෙම පහසුකම ඉතා ඉක්මනින් ඔබ වෙත ලබාදීමට අපි බලාපොරොත්තු වෙමු.
              </div>
            </div>

            <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateRoute('/member/login')}
                className="w-full sm:w-auto bg-[#800D1B] hover:bg-[#6B0B17] text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-sm transition-colors cursor-pointer"
              >
                සාමාජික පිවිසුම් පිටුවට යන්න (Back to Member Login)
              </button>
              <button
                type="button"
                onClick={() => onNavigateRoute('/')}
                className="w-full sm:w-auto border border-neutral-300 hover:bg-neutral-50 text-neutral-700 text-xs sm:text-sm font-bold px-6 py-3 rounded-sm transition-colors cursor-pointer"
              >
                ප්‍රධාන පිටුවට යන්න (Return to Home)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
