'use client';
import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MovieCard } from '@/components/movies/MovieCard';
import { useApp } from '@/app/providers';

const MOODS = [
  { key: 'happy', genre: 35, emoji: '😄', name: 'Happy' },
  { key: 'sad', genre: 18, emoji: '😢', name: 'Sad' },
  { key: 'excited', genre: 28, emoji: '🤩', name: 'Excited' },
  { key: 'relaxed', genre: 10751, emoji: '😌', name: 'Relaxed' },
  { key: 'romantic', genre: 10749, emoji: '💕', name: 'Romantic' },
  { key: 'motivated', genre: 99, emoji: '💪', name: 'Motivated' },
  { key: 'curious', genre: 9648, emoji: '🤔', name: 'Curious' },
  { key: 'scared', genre: 27, emoji: '😱', name: 'Scared' },
];

export default function MoodPage() {
  const { t } = useApp();
  const [selected, setSelected] = useState<typeof MOODS[0] | null>(null);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const pick = async (mood: typeof MOODS[0]) => {
    setSelected(mood);
    setLoading(true);
    const res = await fetch(`/api/discover?type=movie&genre=${mood.genre}&sort=popularity.desc`);
    const data = await res.json();
    setResults(data.results || []);
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">{t('moodTitle')}</h1>
            <p className="text-text2">{t('moodDesc')}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {MOODS.map(m => (
              <button key={m.key} onClick={() => pick(m)} className={`glass rounded-2xl p-6 text-center transition-all hover:scale-105 ${selected?.key === m.key ? 'ring-2 ring-accent' : ''}`}>
                <div className="text-5xl mb-2">{m.emoji}</div>
                <div className="font-semibold">{m.name}</div>
              </button>
            ))}
          </div>
          {loading && <p className="text-center text-text2">Loading...</p>}
          {results.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {results.map((item, i) => <MovieCard key={item.id} item={item} mediaType="movie" index={i} />)}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}