import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'WHAT TO WATCH — Discover Movies & TV Shows',
  description: 'Discover your next favorite movie or TV show. Personalized recommendations, mood discovery, watchlists, and more.',
  openGraph: {
    title: 'WHAT TO WATCH',
    description: 'Discover your next obsession.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-text antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}