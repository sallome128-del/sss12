'use client';
import { useState } from 'react';
import { Heart, Play, Star, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useWatchlist } from '@/lib/store';
import { cn } from '@/lib/utils';

interface Props {
  id: number; mediaType: 'movie' | 'tv'; title: string;
  posterPath: string | null; voteAverage: number; releaseDate: string;
  trailerKey?: string;
}
export function DetailActions({ id, mediaType, title, posterPath, voteAverage, releaseDate, trailerKey }: Props) {
  const { list, toggle, update } = useWatchlist();
  const entry = list.find(e => e.id === id && e.mediaType === mediaType);
  const inList = !!entry;
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [rating, setRating] = useState(entry?.personalRating || 0);

  const handleToggle = () => {
    toggle({ id, mediaType, title, posterPath, voteAverage, releaseDate, addedAt: Date.now(), watched: false });
  };
  const handleWatched = () => {
    if (!inList) toggle({ id, mediaType, title, posterPath, voteAverage, releaseDate, addedAt: Date.now(), watched: true });
    else update(id, mediaType, { watched: !entry!.watched });
  };
  const handleRate = (r: number) => {
    setRating(r);
    if (inList) update(id, mediaType, { personalRating: r });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        {trailerKey && (
          <Button onClick={() => setTrailerOpen(true)}><Play className="w-4 h-4" />Watch Trailer</Button>
        )}
        <Button variant="secondary" onClick={handleToggle}>
          <Heart className={cn('w-4 h-4', inList && 'fill-accent2 text-accent2')} />
          {inList ? 'In Watchlist' : 'Add to Watchlist'}
        </Button>
        <Button variant="outline" onClick={handleWatched}>
          <Check className="w-4 h-4" />
          {entry?.watched ? 'Watched' : 'Mark as Watched'}
        </Button>
      </div>
      {inList && (
        <div>
          <p className="text-sm text-text2 mb-2">Your Rating</p>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map(r => (
              <button key={r} onClick={() => handleRate(r)} className="p-1" aria-label={`Rate ${r} stars`}>
                <Star className={cn('w-6 h-6 transition-colors', r <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-text2 hover:text-yellow-400')} />
              </button>
            ))}
          </div>
        </div>
      )}
      <Modal open={trailerOpen} onClose={() => setTrailerOpen(false)} title={title}>
        <div className="aspect-video w-full">
          <iframe src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="w-full h-full rounded-xl" />
        </div>
      </Modal>
    </div>
  );
}