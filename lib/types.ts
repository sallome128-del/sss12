export interface Movie {
  id: number; title: string; original_title?: string; overview: string;
  poster_path: string | null; backdrop_path: string | null;
  release_date: string; vote_average: number; vote_count: number;
  genre_ids?: number[]; genres?: { id: number; name: string }[];
  runtime?: number; popularity?: number; media_type?: 'movie'; tagline?: string;
}
export interface TVShow {
  id: number; name: string; original_name?: string; overview: string;
  poster_path: string | null; backdrop_path: string | null;
  first_air_date: string; vote_average: number; vote_count: number;
  genre_ids?: number[]; genres?: { id: number; name: string }[];
  number_of_seasons?: number; number_of_episodes?: number;
  popularity?: number; media_type?: 'tv'; tagline?: string;
}
export type MediaItem = Movie | TVShow;
export interface WatchlistEntry {
  id: number; mediaType: 'movie' | 'tv'; title: string;
  posterPath: string | null; voteAverage: number; releaseDate: string;
  addedAt: number; watched: boolean; personalRating?: number;
  notes?: string; genres?: { id: number; name: string }[];
}
export interface UserPreferences {
  favoriteGenres: string[];
  language: 'en' | 'ar';
  theme: 'dark' | 'light';
  notifications: boolean;
}