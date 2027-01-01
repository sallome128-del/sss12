'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/app/providers';
import { posterUrl, getMediaTitle, formatYear, getMediaDate } from '@/lib/utils';

export default function RandomPage() {
  const { t } = useApp();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState<'movie' | 'tv'>('movie');

  const pick = async () => {
    setLoading(true);
    const res = await fetch(`/api/discover?type=${type}&sort=popularity.desc`);
    const data = await res.json();
    const list = data.results || [];
    if (list.length) setItem(list[Math.floor(Math.random() * list.length)]);
    setLoading(false);
  };

  const poster = item ? posterUrl(item.poster_path, 'w500') : null;

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16 min-h-screen">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">{t('randomTitle')}</h1>
          <p className="text-text2 mb-8">{t('randomDesc')}</p>
          <div className="flex justify-center gap-2 mb-8">
            <Button variant={type === 'movie' ? 'primary' : 'secondary'} onClick={() => setType('movie')}>{t('movie')}</Button>
            <Button variant={type === 'tv' ? 'primary' : 'secondary'} onClick={() => setType('tv')}>{t('tvShow')}</Button>
          </div>
          <Button size="lg" onClick={pick} disabled={loading}>
            <Shuffle className="w-5 h-5" />{loading ? t('loading') : t('pickForMe')}
          </Button>
          <AnimatePresence mode="wait">
            {item && (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="mt-10 glass rounded-3xl p-6 max-w-md mx-auto"
              >
                <div className="relative aspect-[2/3] rounded-2xl overflow-hidden mb-4">
                  {poster ? <Image src={poster} alt={getMediaTitle(item)} fill className="object-cover" /> : null}
                </div>
                <h2 className="text-2xl font-bold mb-1">{getMediaTitle(item)}</h2>
                <p className="text-text2 mb-4">{formatYear(getMediaDate(item))} · ⭐ {item.vote_average?.toFixed(1)}</p>
                <Link href={type === 'movie' ? `/movie/${item.id}` : `/tv/${item.id}`}>
                  <Button>{t('viewDetails')}</Button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </>
  );
}