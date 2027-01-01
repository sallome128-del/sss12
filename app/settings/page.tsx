'use client';
import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useApp } from '@/app/providers';
import { Button } from '@/components/ui/Button';
import type { ReactNode } from 'react';

export default function SettingsPage() {
  const { t, lang, setLang, prefs, setPrefs } = useApp();
  const [msg, setMsg] = useState('');

  const exportData = () => {
    const data: Record<string, any> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('wtw_')) data[k] = localStorage.getItem(k);
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'what-to-watch-data.json'; a.click();
    URL.revokeObjectURL(url);
  };

  const clearData = () => {
    if (!confirm('Clear all local data?')) return;
    Object.keys(localStorage).filter(k => k.startsWith('wtw_')).forEach(k => localStorage.removeItem(k));
    setMsg(t('dataCleared'));
    setTimeout(() => location.reload(), 800);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-4">
          <h1 className="text-3xl font-bold mb-6">{t('settings')}</h1>
          <Section title={t('language')}>
            <div className="flex gap-2">
              <Button variant={lang === 'en' ? 'primary' : 'secondary'} onClick={() => setLang('en')}>English</Button>
              <Button variant={lang === 'ar' ? 'primary' : 'secondary'} onClick={() => setLang('ar')}>العربية</Button>
            </div>
          </Section>
          <Section title={t('theme')}>
            <div className="flex gap-2">
              <Button variant={prefs.theme === 'dark' ? 'primary' : 'secondary'} onClick={() => setPrefs(p => ({ ...p, theme: 'dark' }))}>{t('dark')}</Button>
              <Button variant={prefs.theme === 'light' ? 'primary' : 'secondary'} onClick={() => setPrefs(p => ({ ...p, theme: 'light' }))}>{t('light')}</Button>
            </div>
          </Section>
          <Section title={t('notifications')}>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" checked={prefs.notifications} onChange={e => setPrefs(p => ({ ...p, notifications: e.target.checked }))} className="w-5 h-5 accent-accent" />
              <span className="text-sm">{t('enableNotifications')}</span>
            </label>
          </Section>
          <Section title={t('dataManagement')}>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" onClick={exportData}>{t('exportData')}</Button>
              <Button variant="outline" onClick={clearData}>{t('clearData')}</Button>
            </div>
            {msg && <p className="text-sm text-accent mt-2">{msg}</p>}
          </Section>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="glass rounded-2xl p-5">
      <h2 className="text-sm font-semibold text-text2 mb-3 uppercase tracking-wider">{title}</h2>
      {children}
    </div>
  );
}