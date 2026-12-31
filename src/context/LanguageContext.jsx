import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import { translations } from '../locales';
export const LanguageContext = createContext(null);
const KEY = 'temple-lang-v2';
const read = () => { try { const v = localStorage.getItem(KEY); return translations[v] ? v : 'ml'; } catch { return 'ml'; } };
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(read);
  useEffect(() => { document.documentElement.lang = lang; try { localStorage.setItem(KEY, lang); } catch { /* storage unavailable */ } }, [lang]);
  const t = useCallback((path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), translations[lang]) ?? path, [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}