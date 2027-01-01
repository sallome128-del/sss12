import { AlertCircle } from 'lucide-react';
export function DemoNotice() {
  const enabled = Boolean(process.env.TMDB_API_KEY);
  if (enabled) return null;
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-4">
      <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/10 border border-accent/30">
        <AlertCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-semibold">Demo Mode</p>
          <p className="text-text2">TMDB API key not configured. Showing demo data. Add <code className="px-1.5 py-0.5 rounded bg-black/40">TMDB_API_KEY</code> to <code className="px-1.5 py-0.5 rounded bg-black/40">.env.local</code> to enable live data.</p>
        </div>
      </div>
    </div>
  );
}