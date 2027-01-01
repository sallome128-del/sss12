'use client';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useWatchlist } from '@/lib/store';
import { useApp } from '@/app/providers';
import { BarChart3, Eye, Heart, Star } from 'lucide-react';
import type { ReactNode } from 'react';

export default function StatsPage() {
  const { t } = useApp();
  const { list } = useWatchlist();
  const watched = list.filter(e => e.watched);
  const ratings = list.filter(e => e.personalRating);
  const avg = ratings.length ? (ratings.reduce((s, e) => s + (e.personalRating || 0), 0) / ratings.length).toFixed(1) : '—';
  const genreCounts: Record<string, number> = {};
  list.flatMap(e => e.genres || []).forEach(g => { genreCounts[g.name] = (genreCounts[g.name] || 0) + 1; });
  const topGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxGenre = topGenres[0]?.[1] || 1;

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold mb-6">{t('stats')}</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card icon={<Eye />} label={t('totalWatched')} value={watched.length} />
            <Card icon={<Heart />} label={t('watchlistCount')} value={list.length} />
            <Card icon={<Star />} label={t('averageRating')} value={avg} />
            <Card icon={<BarChart3 />} label="Movies" value={list.filter(e => e.mediaType === 'movie').length} />
          </div>
          {topGenres.length > 0 ? (
            <div className="glass rounded-2xl p-6">
              <h2 className="text-lg font-bold mb-4">{t('favoriteGenres')}</h2>
              <div className="space-y-3">
                {topGenres.map(([name, count]) => (
                  <div key={name}>
                    <div className="flex justify-between text-sm mb-1"><span>{name}</span><span className="text-text2">{count}</span></div>
                    <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent2" style={{ width: `${(count / maxGenre) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-center text-text2 py-10">Add titles with genre information to see your stats.</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function Card({ icon, label, value }: { icon: ReactNode; label: string; value: any }) {
  return (
    <div className="glass rounded-2xl p-5">
      <div className="w-10 h-10 rounded-xl bg-accent/20 text-accent flex items-center justify-center mb-3">{icon}</div>
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-xs text-text2 mt-1">{label}</p>
    </div>
  );
}