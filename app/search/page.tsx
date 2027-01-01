'use client';
import { useState, useEffect, useRef } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MovieCard } from '@/components/movies/MovieCard';
import { MovieCardSkeleton } from '@/components/ui/Skeleton';
import { Search as SearchIcon, Clock, X } from 'lucide-react';
import { useSearchHistory } from '@/lib/store';
import { useApp } from '@/app/providers';

export default function SearchPage() {
  const { t } = useApp();
  const [q, setQ] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const { history, add, clear } = useSearchHistory();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    if (!q.trim()) { setResults([]); return; }
    timer.current = setTimeout(async () => {
      setLoading(true);
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.results || []);
      setLoading(false);
      add(q);
    }, 400);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [q]);

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="relative mb-8">
            <SearchIcon className="absolute start-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text2" />
            <input
              autoFocus
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full ps-12 pe-12 py-4 rounded-2xl bg-card border border-white/10 text-lg focus:outline-none focus:border-accent/50"
            />
            {q && (
              <button onClick={() => setQ('')} className="absolute end-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-white/5" aria-label="Clear">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {!q.trim() && history.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold flex items-center gap-2"><Clock className="w-4 h-4" />{t('recentSearches')}</h3>
                <button onClick={clear} className="text-xs text-text2 hover:text-text">{t('clearHistory')}</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.map(h => (
                  <button key={h} onClick={() => setQ(h)} className="px-3 py-1.5 rounded-lg bg-card hover:bg-white/5 border border-white/5 text-sm">{h}</button>
                ))}
              </div>
            </div>
          )}

          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => <MovieCardSkeleton key={i} />)}
            </div>
          )}

          {!loading && results.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
              {results.map((item, i) => (
                <MovieCard key={`${item.media_type || 'movie'}-${item.id}`} item={item} mediaType={item.media_type === 'tv' ? 'tv' : 'movie'} index={i} />
              ))}
            </div>
          )}

          {!q.trim() && history.length === 0 && (
            <div className="text-center py-16 text-text2">
              <SearchIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>{t('emptySearch')}</p>
            </div>
          )}

          {q.trim() && !loading && results.length === 0 && (
            <div className="text-center py-16">
              <p className="text-lg font-semibold mb-2">{t('noResults')}</p>
              <p className="text-text2">{t('noResultsDesc')}</p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}