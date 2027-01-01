import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, Clock, Calendar } from 'lucide-react';
import { getMovieDetails } from '@/lib/tmdb';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/Badge';
import { DetailActions } from '@/components/movies/DetailActions';
import { MovieCard } from '@/components/movies/MovieCard';
import { backdropUrl, posterUrl, formatRuntime, formatDate } from '@/lib/utils';

export const revalidate = 3600;

export default async function MovieDetailPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!id || isNaN(id)) notFound();
  const movie = await getMovieDetails(id);
  if (!movie) notFound();

  const backdrop = backdropUrl(movie.backdrop_path, 'w1280');
  const poster = posterUrl(movie.poster_path, 'w500');
  const trailer = movie.videos?.results?.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube') || movie.videos?.results?.[0];
  const cast = movie.credits?.cast?.slice(0, 10) || [];
  const similar = movie.similar?.results?.slice(0, 12) || [];

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="relative h-[55vh] min-h-[400px]">
          {backdrop && <Image src={backdrop} alt={movie.title} fill priority sizes="100vw" className="object-cover" />}
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 -mt-32 relative z-10">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-48 flex-shrink-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl mx-auto md:mx-0">
              {poster ? <Image src={poster} alt={movie.title} width={500} height={750} className="object-cover" /> : null}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">{movie.title}</h1>
              {movie.tagline && <p className="text-text2 italic mb-3">{movie.tagline}</p>}
              <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                <span className="flex items-center gap-1 font-semibold"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />{movie.vote_average?.toFixed(1)}</span>
                {movie.release_date && <span className="flex items-center gap-1 text-text2"><Calendar className="w-4 h-4" />{formatDate(movie.release_date)}</span>}
                {movie.runtime && <span className="flex items-center gap-1 text-text2"><Clock className="w-4 h-4" />{formatRuntime(movie.runtime)}</span>}
              </div>
              {movie.genres?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {movie.genres.map((g: any) => <Badge key={g.id}>{g.name}</Badge>)}
                </div>
              )}
              <p className="text-text2 mb-6 max-w-3xl leading-relaxed">{movie.overview}</p>
              <DetailActions
                id={movie.id} mediaType="movie" title={movie.title}
                posterPath={movie.poster_path} voteAverage={movie.vote_average}
                releaseDate={movie.release_date} trailerKey={trailer?.key}
              />
            </div>
          </div>

          {cast.length > 0 && (
            <section className="mt-12">
              <h2 className="text-xl font-bold mb-4">Cast</h2>
              <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {cast.map((c: any) => (
                  <div key={c.id} className="flex-none w-32 text-center">
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-card mb-2">
                      {c.profile_path ? (
                        <Image src={`https://image.tmdb.org/t/p/w185${c.profile_path}`} alt={c.name} fill sizes="128px" className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-text2 text-xs p-2 text-center">{c.name}</div>
                      )}
                    </div>
                    <p className="text-xs font-semibold line-clamp-2">{c.name}</p>
                    <p className="text-[11px] text-text2 line-clamp-1">{c.character}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {similar.length > 0 && (
            <section className="mt-12">
              <h2 className="text-xl font-bold mb-4">Similar Movies</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {similar.map((item: any, i: number) => (
                  <MovieCard key={item.id} item={item} mediaType="movie" index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}