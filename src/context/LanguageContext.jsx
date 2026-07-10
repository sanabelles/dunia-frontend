import { createContext, useContext, useState, useMemo } from 'react';
import { dict } from '../i18n';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('fr');

  const t = useMemo(() => {
    const table = dict[lang];
    return (key) => table[key] ?? key;
  }, [lang]);

  const value = { lang, setLang, t };
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
