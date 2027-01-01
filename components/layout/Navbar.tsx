'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, Heart, User, Globe, Film } from 'lucide-react';
import { useApp } from '@/app/providers';
import { cn } from '@/lib/utils';

const links = [
  { href: '/', key: 'home' },
  { href: '/explore', key: 'explore' },
  { href: '/mood', key: 'mood' },
  { href: '/random', key: 'random' },
  { href: '/compare', key: 'compare' },
  { href: '/stats', key: 'stats' },
];

export function Navbar() {
  const pathname = usePathname() || '/';
  const { t, lang, setLang } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 glass border-b border-white/5">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent2 flex items-center justify-center shadow-lg shadow-accent/30">
            <Film className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight gradient-text hidden sm:inline">{t('brand')}</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {links.map(l => {
            const active = pathname === l.href || (l.href !== '/' && pathname.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                className={cn('relative px-3 py-2 rounded-lg text-sm font-medium transition-colors', active ? 'text-text' : 'text-text2 hover:text-text')}
              >
                {t(l.key)}
                {active && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg bg-white/5 -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/search" className="p-2 rounded-lg hover:bg-white/5 text-text2 hover:text-text transition-colors" aria-label={t('search')}>
            <Search className="w-5 h-5" />
          </Link>
          <Link href="/watchlist" className="p-2 rounded-lg hover:bg-white/5 text-text2 hover:text-text transition-colors" aria-label={t('watchlist')}>
            <Heart className="w-5 h-5" />
          </Link>
          <Link href="/profile" className="p-2 rounded-lg hover:bg-white/5 text-text2 hover:text-text transition-colors" aria-label={t('profile')}>
            <User className="w-5 h-5" />
          </Link>
          <button
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="p-2 rounded-lg hover:bg-white/5 text-text2 hover:text-text transition-colors flex items-center gap-1 text-xs font-semibold"
            aria-label="Toggle language"
          >
            <Globe className="w-4 h-4" />
            <span className="hidden sm:inline">{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>
          <button
            onClick={() => setMobileOpen(v => !v)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/5 text-text2 hover:text-text"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-white/5"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {links.map(l => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn('px-3 py-2 rounded-lg text-sm font-medium', pathname === l.href ? 'bg-white/5 text-text' : 'text-text2 hover:text-text')}
                >
                  {t(l.key)}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}