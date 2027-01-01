'use client';
import { createContext, useContext, useEffect, ReactNode } from 'react';
import { usePreferences } from '@/lib/store';
import type { UserPreferences } from '@/lib/types';
import { t as translate, type Lang } from '@/lib/i18n';

interface Ctx {
  lang: Lang;
  setLang: (l: Lang) => void;
  prefs: UserPreferences;
  setPrefs: (p: UserPreferences | ((p: UserPreferences) => UserPreferences)) => void;
  t: (key: string) => string;
}
const AppCtx = createContext<Ctx | null>(null);
export function useApp() {
  const c = useContext(AppCtx);
  if (!c) throw new Error('useApp must be used within Providers');
  return c;
}
export function Providers({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = usePreferences();
  const lang: Lang = prefs.language || 'en';
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);
  const value: Ctx = {
    lang,
    setLang: (l) => setPrefs(p => ({ ...p, language: l })),
    prefs, setPrefs,
    t: (key) => translate(lang, key),
  };
  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}