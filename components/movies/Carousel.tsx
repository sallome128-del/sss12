'use client';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MovieCard } from './MovieCard';

export function Carousel({ items, mediaType, title }: { items: any[]; mediaType: 'movie' | 'tv'; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * 400, behavior: 'smooth' });
  };
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
        <div className="flex gap-1">
          <button onClick={() => scroll(-1)} className="p-2 rounded-lg bg-card hover:bg-white/5 border border-white/5" aria-label="Previous"><ChevronLeft className="w-4 h-4" /></button>
          <button onClick={() => scroll(1)} className="p-2 rounded-lg bg-card hover:bg-white/5 border border-white/5" aria-label="Next"><ChevronRight className="w-4 h-4" /></button>
        </div>
      </div>
      <div ref={ref} className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2">
        {items.slice(0, 20).map((item, i) => (
          <div key={`${mediaType}-${item.id}`} className="flex-none w-36 sm:w-44 md:w-48">
            <MovieCard item={item} mediaType={mediaType} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}