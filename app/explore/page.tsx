'use client';
import { useEffect, useState, useCallback } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MovieCard } from '@/components/movies/MovieCard';
import { MovieCardSkeleton } from '@/components/ui/Skeleton';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/app/providers';

const GENRES = [
  { id: 28, name: 'Action' }, { id: 12, name: 'Adventure' }, { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' }, { id: 80, name: 'Crime' }, { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' }, { id: 27, name: 'Horror' }, { id: 9648, name: 'Mystery' },
  { id: 10749, name: 'Romance' }, { id: 878, name: 'Sci-Fi' }, { id: 53, name: 'Thriller' },
];

export default function ExplorePage() {
  const { t } = useApp();
  const [type, setType] = useState<'movie' | 'tv'>('movie');
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [rating, setRating] = useState('');
  const [sort, setSort] = useState('popularity.desc');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async (p: number, reset: boolean) => {
    setLoading(true);
    const params = new URLSearchParams({ type, sort, page: String(p) });
    if (genre) params.set('genre', genre);
    if (year) params.set('year', year);
    if (rating) params.set('rating', rating);
    const res = await fetch(`/api/discover?${params.toString()}`);
    const data = await res.json();
    setItems(prev => reset ? (data.results || []) : [...prev, ...(data.results || [])]);
    setPage(p);
    setLoading(false);
  }, [type, genre, year, rating, sort]);

  useEffect(() => { load(1, true); /* eslint-disable-next-line */ }, [type, genre, year, rating, sort]);

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold mb-6">{t('explore')}</h1>
          <div className="glass rounded-2xl p-4 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <select value={type} onChange={e => setType(e.target.value as 'movie' | 'tv')} className="bg-bg border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="movie">{t('movie')}</option><option value="tv">{t('tvShow')}</option>
              </select>
              <select value={genre} onChange={e => setGenre(e.target.value)} className="bg-bg border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="">{t('all')} {t('genres')}</option>
                {GENRES.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
              </select>
              <input type="number" placeholder={t('year')} value={year} onChange={e => setYear(e.target.value)} className="bg-bg border border-white/10 rounded-lg px-3 py-2 text-sm" />
              <select value={rating} onChange={e => setRating(e.target.value)} className="bg-bg border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="">{t('rating')}</option><option value="9">9+</option><option value="8">8+</option><option value="7">7+</option>
              </select>
              <select value={sort} onChange={e => setSort(e.target.value)} className="bg-bg border border-white/10 rounded-lg px-3 py-2 text-sm">
                <option value="popularity.desc">{t('popularity')}</option>
                <option value="vote_average.desc">{t('highestRated')}</option>
                <option value="primary_release_date.desc">{t('latest')}</option>
              </select>
            </div>
            {(genre || year || rating) && (
              <button onClick={() => { setGenre(''); setYear(''); setRating(''); }} className="mt-3 text-sm text-accent hover:underline">{t('clearFilters')}</button>
            )}
          </div>
          {loading && items.length === 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {Array.from({ length: 15 }).map((_, i) => <MovieCardSkeleton key={i} />)}
            </div>
          ) : items.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg font-semibold mb-2">{t('noResults')}</p>
              <p className="text-text2">{t('noResultsDesc')}</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {items.map((item, i) => <MovieCard key={`${type}-${item.id}`} item={item} mediaType={type} index={i} />)}
              </div>
              <div className="text-center mt-10">
                <Button variant="secondary" onClick={() => load(page + 1, false)} disabled={loading}>
                  {loading ? t('loading') : t('loadMore')}
                </Button>
              </div>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}