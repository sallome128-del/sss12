import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Star, Calendar, Tv } from 'lucide-react';
import { getTVDetails } from '@/lib/tmdb';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Badge } from '@/components/ui/Badge';
import { DetailActions } from '@/components/movies/DetailActions';
import { MovieCard } from '@/components/movies/MovieCard';
import { backdropUrl, posterUrl, formatDate } from '@/lib/utils';

export const revalidate = 3600;

export default async function TVDetailPage({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (!id || isNaN(id)) notFound();
  const show = await getTVDetails(id);
  if (!show) notFound();

  const backdrop = backdropUrl(show.backdrop_path, 'w1280');
  const poster = posterUrl(show.poster_path, 'w500');
  const trailer = show.videos?.results?.find((v: any) => v.type === 'Trailer' && v.site === 'YouTube') || show.videos?.results?.[0];
  const cast = show.credits?.cast?.slice(0, 10) || [];
  const similar = show.similar?.results?.slice(0, 12) || [];

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <div className="relative h-[55vh] min-h-[400px]">
          {backdrop && <Image src={backdrop} alt={show.name} fill priority sizes="100vw" className="object-cover" />}
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-transparent" />
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 -mt-32 relative z-10">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-48 flex-shrink-0 rounded-2xl overflow-hidden border border-white/10 shadow-2xl mx-auto md:mx-0">
              {poster ? <Image src={poster} alt={show.name} width={500} height={750} className="object-cover" /> : null}
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">{show.name}</h1>
              {show.tagline && <p className="text-text2 italic mb-3">{show.tagline}</p>}
              <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
                <span className="flex items-center gap-1 font-semibold"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />{show.vote_average?.toFixed(1)}</span>
                {show.first_air_date && <span className="flex items-center gap-1 text-text2"><Calendar className="w-4 h-4" />{formatDate(show.first_air_date)}</span>}
                {show.number_of_seasons && <span className="flex items-center gap-1 text-text2"><Tv className="w-4 h-4" />{show.number_of_seasons} Seasons</span>}
                {show.number_of_episodes && <span className="text-text2">{show.number_of_episodes} Episodes</span>}
              </div>
              {show.genres?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {show.genres.map((g: any) => <Badge key={g.id}>{g.name}</Badge>)}
                </div>
              )}
              <p className="text-text2 mb-6 max-w-3xl leading-relaxed">{show.overview}</p>
              <DetailActions
                id={show.id} mediaType="tv" title={show.name}
                posterPath={show.poster_path} voteAverage={show.vote_average}
                releaseDate={show.first_air_date} trailerKey={trailer?.key}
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
              <h2 className="text-xl font-bold mb-4">Similar Shows</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {similar.map((item: any, i: number) => (
                  <MovieCard key={item.id} item={item} mediaType="tv" index={i} />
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