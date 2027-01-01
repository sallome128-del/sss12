'use client';
import { useEffect, useState, useCallback } from 'react';
import type { WatchlistEntry, UserPreferences } from './types';

type Listener = () => void;
const listeners = new Set<Listener>();
function notify() { listeners.forEach(l => l()); }

function readWatchlist(): WatchlistEntry[] {
  if (typeof window === 'undefined') return [];
  try { const raw = window.localStorage.getItem('wtw_watchlist'); return raw ? JSON.parse(raw) : []; }
  catch { return []; }
}
function writeWatchlist(list: WatchlistEntry[]) {
  if (typeof window !== 'undefined') window.localStorage.setItem('wtw_watchlist', JSON.stringify(list));
  notify();
}
export function useWatchlist() {
  const [list, setList] = useState<WatchlistEntry[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setList(readWatchlist());
    setLoaded(true);
    const l = () => setList(readWatchlist());
    listeners.add(l);
    return () => { listeners.delete(l); };
  }, []);
  const toggle = useCallback((item: WatchlistEntry) => {
    const cur = readWatchlist();
    const exists = cur.some(e => e.id === item.id && e.mediaType === item.mediaType);
    const next = exists ? cur.filter(e => !(e.id === item.id && e.mediaType === item.mediaType)) : [item, ...cur];
    writeWatchlist(next);
  }, []);
  const update = useCallback((id: number, mediaType: 'movie' | 'tv', patch: Partial<WatchlistEntry>) => {
    const cur = readWatchlist();
    writeWatchlist(cur.map(e => e.id === id && e.mediaType === mediaType ? { ...e, ...patch } : e));
  }, []);
  const remove = useCallback((id: number, mediaType: 'movie' | 'tv') => {
    const cur = readWatchlist();
    writeWatchlist(cur.filter(e => !(e.id === id && e.mediaType === mediaType)));
  }, []);
  const has = useCallback((id: number, mediaType: 'movie' | 'tv') => {
    return list.some(e => e.id === id && e.mediaType === mediaType);
  }, [list]);
  return { list, toggle, update, remove, has, loaded };
}

function safeParse<T>(val: string | null, fallback: T): T {
  if (!val) return fallback;
  try { return JSON.parse(val); } catch { return fallback; }
}
export function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const raw = window.localStorage.getItem(key);
    setValue(safeParse(raw, initial));
    setLoaded(true);
  }, [key]);
  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue(prev => {
      const val = typeof next === 'function' ? (next as (p: T) => T)(prev) : next;
      if (typeof window !== 'undefined') window.localStorage.setItem(key, JSON.stringify(val));
      return val;
    });
  }, [key]);
  return [value, update, loaded] as const;
}

const PREFERENCES_KEY = 'wtw_preferences';
export function usePreferences() {
  return useLocalStorage<UserPreferences>(PREFERENCES_KEY, {
    favoriteGenres: [], language: 'en', theme: 'dark', notifications: true,
  });
}

const HISTORY_KEY = 'wtw_search_history';
export function useSearchHistory() {
  const [history, setHistory] = useLocalStorage<string[]>(HISTORY_KEY, []);
  const add = (q: string) => setHistory(prev => [q, ...prev.filter(x => x !== q)].slice(0, 12));
  const clear = () => setHistory([]);
  return { history, add, clear };
}