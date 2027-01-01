import { getTrendingMovies, getPopularTV, getTopRatedMovies, getUpcomingMovies } from '@/lib/tmdb';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroBanner } from '@/components/movies/HeroBanner';
import { Carousel } from '@/components/movies/Carousel';
import { DemoNotice } from '@/components/DemoNotice';

export const revalidate = 3600;

export default async function HomePage() {
  const [trending, popularTV, topRated, upcoming] = await Promise.all([
    getTrendingMovies(), getPopularTV(), getTopRatedMovies(), getUpcomingMovies(),
  ]);
  const featured = trending[0];
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <DemoNotice />
        {featured && <HeroBanner item={featured} mediaType="movie" />}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
          <Carousel items={trending} mediaType="movie" title="Trending Movies" />
          <Carousel items={popularTV} mediaType="tv" title="Popular TV Shows" />
          <Carousel items={topRated} mediaType="movie" title="Top Rated Movies" />
          <Carousel items={upcoming} mediaType="movie" title="Upcoming Releases" />
        </div>
      </main>
      <Footer />
    </>
  );
}