'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Info, Heart } from 'lucide-react';
import { backdropUrl, getMediaTitle, getMediaDate, formatYear, cn } from '@/lib/utils';
import { useWatchlist } from '@/lib/store';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';

export function HeroBanner({ item, mediaType = 'movie' }: { item: any; mediaType?: 'movie' | 'tv' }) {
  const { has, toggle } = useWatchlist();
  if (!item) return null;
  const id = item.id;
  const title = getMediaTitle(item);
  const date = getMediaDate(item);
  const backdrop = backdropUrl(item.backdrop_path, 'w1280');
  const inList = has(id, mediaType);
  const handleToggle = () => {
    toggle({ id, mediaType, title, posterPath: item.poster_path, voteAverage: item.vote_average, releaseDate: date, addedAt: Date.now(), watched: false });
  };
  return (
    <section className="relative h-[70vh] min-h-[500px] max-h-[800px] -mt-16">
      {backdrop && <Image src={backdrop} alt={title} fill priority sizes="100vw" className="object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/40 to-transparent" />
      <div className="relative h-full mx-auto max-w-7xl px-4 sm:px-6 flex items-end pb-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-2xl">
          <Badge variant="accent" className="mb-3">{mediaType === 'movie' ? 'Movie' : 'TV Show'}</Badge>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 leading-tight">{title}</h1>
          <div className="flex items-center gap-3 mb-4 text-sm flex-wrap">
            <span className="flex items-center gap-1 font-semibold"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />{item.vote_average?.toFixed(1)}</span>
            <span className="text-text2">{formatYear(date)}</span>
            {item.genres?.slice(0, 3).map((g: any) => <Badge key={g.id}>{g.name}</Badge>)}
          </div>
          <p className="text-text2 text-sm sm:text-base line-clamp-3 mb-6 max-w-xl">{item.overview}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={mediaType === 'movie' ? `/movie/${id}` : `/tv/${id}`}>
              <Button size="lg"><Info className="w-4 h-4" />View Details</Button>
            </Link>
            <Button size="lg" variant="secondary" onClick={handleToggle}>
              <Heart className={cn('w-4 h-4', inList && 'fill-accent2 text-accent2')} />
              {inList ? 'In Watchlist' : 'Add to Watchlist'}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}