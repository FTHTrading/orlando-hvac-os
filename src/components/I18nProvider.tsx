'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DICTIONARIES, type Dictionary, type UiLang } from '@/lib/i18n/dictionaries';

interface I18nContextValue {
  lang: UiLang;
  setLang: (lang: UiLang) => void;
  t: Dictionary;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'en',
  setLang: () => undefined,
  t: DICTIONARIES.en,
});

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<UiLang>('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('climatecraft_lang');
    if (saved === 'en' || saved === 'es' || saved === 'pt') {
      setLangState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (next: UiLang) => {
    setLangState(next);
    window.localStorage.setItem('climatecraft_lang', next);
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t: DICTIONARIES[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
