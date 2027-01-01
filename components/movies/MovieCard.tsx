'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Heart } from 'lucide-react';
import { posterUrl, getMediaTitle, getMediaDate, formatYear, cn } from '@/lib/utils';
import { useWatchlist } from '@/lib/store';
import type { MouseEvent } from 'react';

export function MovieCard({ item, mediaType, index = 0 }: { item: any; mediaType: 'movie' | 'tv'; index?: number }) {
  const { has, toggle } = useWatchlist();
  const id = item.id;
  const poster = posterUrl(item.poster_path, 'w500');
  const title = getMediaTitle(item);
  const year = formatYear(getMediaDate(item));
  const inList = has(id, mediaType);

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggle({
      id, mediaType, title,
      posterPath: item.poster_path,
      voteAverage: item.vote_average,
      releaseDate: getMediaDate(item),
      addedAt: Date.now(),
      watched: false,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.4 }}
      className="group"
    >
      <Link href={mediaType === 'movie' ? `/movie/${id}` : `/tv/${id}`} className="block">
        <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-card border border-white/5">
          {poster ? (
            <Image src={poster} alt={title} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-text2 text-sm p-2 text-center">{title}</div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-2 end-2 flex items-center gap-1 px-2 py-1 rounded-lg bg-black/60 backdrop-blur-sm text-xs font-semibold">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            {item.vote_average?.toFixed(1) ?? '—'}
          </div>
          <button
            onClick={handleToggle}
            className="absolute top-2 start-2 p-2 rounded-lg bg-black/60 backdrop-blur-sm hover:bg-black/80 transition-colors"
            aria-label={inList ? 'Remove from watchlist' : 'Add to watchlist'}
          >
            <Heart className={cn('w-4 h-4', inList ? 'fill-accent2 text-accent2' : 'text-white')} />
          </button>
        </div>
        <div className="mt-2 px-1">
          <h3 className="text-sm font-semibold line-clamp-1 group-hover:text-accent transition-colors">{title}</h3>
          <p className="text-xs text-text2">{year}</p>
        </div>
      </Link>
    </motion.div>
  );
}