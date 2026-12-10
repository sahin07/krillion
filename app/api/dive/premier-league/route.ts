import { NextResponse } from 'next/server';
import {
  getPremierLeaguePack,
  toPremierLeaguePublicPack,
} from '@/lib/dive/premier-league';

export const dynamic = 'force-dynamic';

/** Premier League Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getPremierLeaguePack();
  return NextResponse.json({
    mode: 'premier-league' as const,
    pack: toPremierLeaguePublicPack(pack),
  });
}
