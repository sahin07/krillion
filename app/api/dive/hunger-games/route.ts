import { NextResponse } from 'next/server';
import { getHungerGamesPack, toHungerGamesPublicPack } from '@/lib/dive/hunger-games';

export const dynamic = 'force-dynamic';

/** Hunger Games Krillion public pack (no answer keys). Fan-made. */
export async function GET() {
  const pack = getHungerGamesPack();
  return NextResponse.json({
    mode: 'hunger-games' as const,
    pack: toHungerGamesPublicPack(pack),
  });
}
