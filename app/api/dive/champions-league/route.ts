import { NextResponse } from 'next/server';
import {
  getChampionsLeaguePack,
  toChampionsLeaguePublicPack,
} from '@/lib/dive/champions-league';

export const dynamic = 'force-dynamic';

/** Champions League Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getChampionsLeaguePack();
  return NextResponse.json({
    mode: 'champions-league' as const,
    pack: toChampionsLeaguePublicPack(pack),
  });
}
