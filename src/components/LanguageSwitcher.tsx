import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageCode } from '../types';

interface LanguageSwitcherProps {
  variant?: 'light' | 'dark' | 'compact';
}

const LANG_OPTIONS: { code: LanguageCode; label: string; aria: string }[] = [
  { code: 'si', label: 'සිං', aria: 'Switch to Sinhala' },
  { code: 'ta', label: 'தமி', aria: 'Switch to Tamil' },
  { code: 'en', label: 'EN', aria: 'Switch to English' },
];

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  variant = 'light',
}) => {
  const { lang, setLang } = useLanguage();

  const containerCls =
    variant === 'dark'
      ? 'inline-flex items-center border border-white/20 bg-white/5 text-white'
      : 'inline-flex items-center border border-black/15 bg-[#F5F5F5] text-[#222222]';

  return (
    <div
      className={`${containerCls} shrink-0`}
      role="group"
      aria-label="Language Switcher"
    >
      <span
        className={`px-1.5 flex items-center ${
          variant === 'dark' ? 'text-white/60' : 'text-[#555555]'
        }`}
        aria-hidden="true"
      >
        <Globe className="w-3.5 h-3.5" />
      </span>
      {LANG_OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-label={opt.aria}
            aria-pressed={active}
            className={`px-2 py-1 text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
              active
                ? variant === 'dark'
                  ? 'bg-white text-[#800D1B]'
                  : 'bg-[#B51224] text-white'
                : variant === 'dark'
                  ? 'text-white/85 hover:text-white hover:bg-white/15'
                  : 'text-[#333333] hover:text-[#B51224] hover:bg-white'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
