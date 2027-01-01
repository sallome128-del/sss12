'use client';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useWatchlist } from '@/lib/store';
import { useApp } from '@/app/providers';
import { Button } from '@/components/ui/Button';
import { User, Heart, Eye, Star, Settings } from 'lucide-react';
import type { ReactNode } from 'react';

export default function ProfilePage() {
  const { t } = useApp();
  const { list } = useWatchlist();
  const watched = list.filter(e => e.watched);
  const shows = list.filter(e => e.mediaType === 'tv');
  const ratings = list.filter(e => e.personalRating);
  const avg = ratings.length ? (ratings.reduce((s, e) => s + (e.personalRating || 0), 0) / ratings.length).toFixed(1) : '—';

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="glass rounded-2xl p-6 mb-8 flex flex-wrap items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent to-accent2 flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1 min-w-[200px]">
              <h1 className="text-2xl font-bold">{t('guestMode')}</h1>
              <p className="text-sm text-text2">{t('guestModeDesc')}</p>
            </div>
            <Link href="/settings"><Button variant="secondary"><Settings className="w-4 h-4" />{t('settings')}</Button></Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatCard icon={<Heart />} label={t('watchlistCount')} value={list.length} />
            <StatCard icon={<Eye />} label={t('totalWatched')} value={watched.length} />
            <StatCard icon={<Star />} label={t('averageRating')} value={avg} />
            <StatCard icon={<Heart />} label={t('totalShows')} value={shows.length} />
          </div>
          <div className="text-center"><Link href="/stats"><Button>{t('stats')}</Button></Link></div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function StatCard({ icon, label, value }: { icon: ReactNode; label: string; value: any }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="w-10 h-10 rounded-xl bg-accent/20 text-accent flex items-center justify-center mb-3">{icon}</div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-text2 mt-1">{label}</p>
    </div>
  );
}