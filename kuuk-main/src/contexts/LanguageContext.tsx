import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations, Language, TranslationContent } from '@/i18n/translations';
import { useAuth } from './AuthContext';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationContent;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('en');
  const { profile, updateProfile } = useAuth();

  useEffect(() => {
    if (profile?.lang) {
      setLangState(profile.lang as Language);
    }
  }, [profile?.lang]);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = async (newLang: Language) => {
    setLangState(newLang);
    if (profile) {
      await updateProfile({ lang: newLang });
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        t: translations[lang],
        isRTL: lang === 'ar',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

export type { Language };
