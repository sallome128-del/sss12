import { DEMO_MOVIES, DEMO_TV } from './demo-data';
import type { Movie, TVShow } from './types';

const TMDB_BASE = 'https://api.themoviedb.org/3';
const KEY = process.env.TMDB_API_KEY;
export const tmdbEnabled = Boolean(KEY);

async function tmdbFetch<T>(path: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!KEY) return null;
  const url = new URL(`${TMDB_BASE}${path}`);
  url.searchParams.set('api_key', KEY);
  url.searchParams.set('language', params.language || 'en-US');
  for (const [k, v] of Object.entries(params)) {
    if (k !== 'language') url.searchParams.set(k, v);
  }
  try {
    const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    return res.json();
  } catch { return null; }
}

export async function getTrendingMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<{ results: Movie[] }>('/trending/movie/week');
  return data?.results ?? DEMO_MOVIES;
}
export async function getPopularMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<{ results: Movie[] }>('/movie/popular');
  return data?.results ?? DEMO_MOVIES;
}
export async function getTopRatedMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<{ results: Movie[] }>('/movie/top_rated');
  return data?.results ?? DEMO_MOVIES;
}
export async function getUpcomingMovies(): Promise<Movie[]> {
  const data = await tmdbFetch<{ results: Movie[] }>('/movie/upcoming');
  return data?.results ?? DEMO_MOVIES;
}
export async function getPopularTV(): Promise<TVShow[]> {
  const data = await tmdbFetch<{ results: TVShow[] }>('/tv/popular');
  return data?.results ?? DEMO_TV;
}
export async function getMovieDetails(id: number): Promise<any> {
  const data = await tmdbFetch<any>(`/movie/${id}`, { append_to_response: 'credits,videos,similar,recommendations' });
  if (data) return data;
  return DEMO_MOVIES.find(m => m.id === id) ?? null;
}
export async function getTVDetails(id: number): Promise<any> {
  const data = await tmdbFetch<any>(`/tv/${id}`, { append_to_response: 'credits,videos,similar,recommendations' });
  if (data) return data;
  return DEMO_TV.find(t => t.id === id) ?? null;
}
export async function searchMedia(query: string, type: 'multi' | 'movie' | 'tv' = 'multi'): Promise<any[]> {
  if (!query.trim()) return [];
  const data = await tmdbFetch<{ results: any[] }>(`/search/${type}`, { query });
  if (data) return data.results;
  const q = query.toLowerCase();
  const movies = DEMO_MOVIES.filter(m => m.title.toLowerCase().includes(q));
  const tv = DEMO_TV.filter(t => t.name.toLowerCase().includes(q));
  return type === 'movie' ? movies : type === 'tv' ? tv : [...movies, ...tv];
}
export async function discover(opts: {
  type?: 'movie' | 'tv'; genre?: string; year?: string;
  sort?: string; rating?: string; page?: number;
}): Promise<any[]> {
  const type = opts.type || 'movie';
  const params: Record<string, string> = { page: String(opts.page || 1), sort_by: opts.sort || 'popularity.desc' };
  if (opts.genre) params.with_genres = opts.genre;
  if (opts.year) params.primary_release_year = opts.year;
  if (opts.rating) params['vote_average.gte'] = opts.rating;
  const data = await tmdbFetch<{ results: any[] }>(`/discover/${type}`, params);
  if (data) return data.results;
  const list: any[] = type === 'tv' ? DEMO_TV : DEMO_MOVIES;
  let filtered = [...list];
  if (opts.genre) { const gid = Number(opts.genre); filtered = filtered.filter(m => m.genre_ids?.includes(gid)); }
  if (opts.year) filtered = filtered.filter(m => (m.release_date || m.first_air_date || '').startsWith(opts.year!));
  if (opts.rating) filtered = filtered.filter(m => m.vote_average >= Number(opts.rating));
  if (opts.sort === 'vote_average.desc') filtered.sort((a, b) => b.vote_average - a.vote_average);
  else if (opts.sort === 'primary_release_date.desc') filtered.sort((a, b) => (b.release_date || b.first_air_date || '').localeCompare(a.release_date || a.first_air_date || ''));
  return filtered;
}