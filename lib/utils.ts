import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) { return twMerge(clsx(inputs)); }
export const TMDB_IMG = 'https://image.tmdb.org/t/p';
export function posterUrl(path: string | null, size: 'w342' | 'w500' | 'w780' = 'w500') {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${TMDB_IMG}/${size}${path}`;
}
export function backdropUrl(path: string | null, size: 'w780' | 'w1280' | 'original' = 'w1280') {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return `${TMDB_IMG}/${size}${path}`;
}
export function formatRuntime(min: number | undefined) {
  if (!min) return '';
  const h = Math.floor(min / 60); const m = min % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
export function formatDate(date: string | undefined) {
  if (!date) return '';
  try { return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }); }
  catch { return date; }
}
export function formatYear(date: string | undefined) { return date ? date.slice(0, 4) : ''; }
export function getMediaTitle(item: any): string { return item.title || item.name || 'Untitled'; }
export function getMediaDate(item: any): string { return item.release_date || item.first_air_date || ''; }