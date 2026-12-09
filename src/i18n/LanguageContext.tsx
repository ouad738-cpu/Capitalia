import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'ca' | 'es' | 'en' | 'fr';

export interface LanguageOption {
  code: Language;
  shortLabel: string;
  nativeName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'ca', shortLabel: 'CA', nativeName: 'Català' },
  { code: 'es', shortLabel: 'ES', nativeName: 'Castellano' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
];

export const LOCALE_MAP: Record<Language, string> = {
  ca: 'ca-ES',
  es: 'es-ES',
  en: 'en-GB',
  fr: 'fr-FR',
};

const PAGE_TITLES: Record<Language, string> = {
  ca: 'MoneyTrees | Assessoria Financera',
  es: 'MoneyTrees | Asesoría Financiera',
  en: 'MoneyTrees | Financial Advisory',
  fr: 'MoneyTrees | Conseil Financier',
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  locale: string;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'ca',
  setLanguage: () => {},
  locale: 'ca-ES',
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('moneytrees_lang');
      if (saved === 'ca' || saved === 'es' || saved === 'en' || saved === 'fr') {
        return saved;
      }
    }
    return 'ca';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('moneytrees_lang', language);
      document.documentElement.lang = language;
      document.title = PAGE_TITLES[language];
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        locale: LOCALE_MAP[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
