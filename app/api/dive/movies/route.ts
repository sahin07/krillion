import { NextResponse } from 'next/server';
import { getMoviesPack, toMoviesPublicPack } from '@/lib/dive/movies';

export const dynamic = 'force-dynamic';

/** Movies Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getMoviesPack();
  return NextResponse.json({
    mode: 'movies' as const,
    pack: toMoviesPublicPack(pack),
  });
}
