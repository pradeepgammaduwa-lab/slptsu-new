import React, { createContext, useContext, useEffect, useState } from 'react';
import { LanguageCode } from '../types';
import { TRANSLATIONS, TranslationDictionary } from '../i18n/translations';

interface LanguageContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Default language: Sinhala (si) per confirmed SLPTSU requirement
  const [lang, setLangState] = useState<LanguageCode>('si');

  useEffect(() => {
    try {
      if (typeof document !== 'undefined' && document.documentElement) {
        document.documentElement.lang = lang;
        document.documentElement.setAttribute('data-lang', lang);
      }
    } catch {
      // Ignore if documentElement attributes are restricted
    }
  }, [lang]);

  const setLang = (next: LanguageCode) => {
    setLangState(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
