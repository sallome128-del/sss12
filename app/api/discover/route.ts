import { NextRequest, NextResponse } from 'next/server';
import { discover } from '@/lib/tmdb';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const results = await discover({
    type: (sp.get('type') as 'movie' | 'tv') || 'movie',
    genre: sp.get('genre') || undefined,
    year: sp.get('year') || undefined,
    sort: sp.get('sort') || 'popularity.desc',
    rating: sp.get('rating') || undefined,
    page: Number(sp.get('page') || 1),
  });
  return NextResponse.json({ results });
}