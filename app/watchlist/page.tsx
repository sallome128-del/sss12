'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MovieCard } from '@/components/movies/MovieCard';
import { Button } from '@/components/ui/Button';
import { useWatchlist } from '@/lib/store';
import { useApp } from '@/app/providers';

export default function WatchlistPage() {
  const { t } = useApp();
  const { list } = useWatchlist();
  const [filter, setFilter] = useState<'all' | 'movie' | 'tv' | 'watched'>('all');

  const filtered = list.filter(e => {
    if (filter === 'all') return true;
    if (filter === 'watched') return e.watched;
    return e.mediaType === filter;
  });

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold mb-6">{t('watchlist')}</h1>
          <div className="flex flex-wrap gap-2 mb-8">
            {(['all', 'movie', 'tv', 'watched'] as const).map(f => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f ? 'bg-accent text-white' : 'bg-card text-text2 hover:text-text border border-white/5'}`}>
                {f === 'all' ? t('all') : f === 'movie' ? t('movie') : f === 'tv' ? t('tvShow') : t('watched')}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl font-semibold mb-2">{t('emptyWatchlist')}</p>
              <p className="text-text2 mb-6">{t('emptyWatchlistDesc')}</p>
              <Link href="/explore"><Button>{t('exploreNow')}</Button></Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filtered.map((entry, i) => (
                <MovieCard
                  key={`${entry.mediaType}-${entry.id}`}
                  item={{ id: entry.id, title: entry.title, poster_path: entry.posterPath, vote_average: entry.voteAverage, release_date: entry.releaseDate }}
                  mediaType={entry.mediaType}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}