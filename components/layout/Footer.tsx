'use client';
import Link from 'next/link';
import { Film } from 'lucide-react';
import { useApp } from '@/app/providers';

export function Footer() {
  const { t } = useApp();
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent2 flex items-center justify-center">
                <Film className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold gradient-text">{t('brand')}</span>
            </div>
            <p className="text-sm text-text2 max-w-sm">{t('footerDesc')}</p>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-sm text-text2">
              <li><Link href="/explore" className="hover:text-text transition-colors">{t('explore')}</Link></li>
              <li><Link href="/mood" className="hover:text-text transition-colors">{t('mood')}</Link></li>
              <li><Link href="/random" className="hover:text-text transition-colors">{t('random')}</Link></li>
              <li><Link href="/stats" className="hover:text-text transition-colors">{t('stats')}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-3">{t('followUs')}</h4>
            <p className="text-sm text-text2">{t('poweredBy')}</p>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/5 text-xs text-text2 text-center">
          © {new Date().getFullYear()} {t('brand')}. {t('allRightsReserved')}
        </div>
      </div>
    </footer>
  );
}