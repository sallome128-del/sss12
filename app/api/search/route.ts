import { NextRequest, NextResponse } from 'next/server';
import { searchMedia } from '@/lib/tmdb';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') || '';
  const results = await searchMedia(q);
  return NextResponse.json({ results });
}