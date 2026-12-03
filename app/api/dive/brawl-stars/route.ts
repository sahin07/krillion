import { NextResponse } from 'next/server';
import { getBrawlStarsPack, toBrawlStarsPublicPack } from '@/lib/dive/brawl-stars';

export const dynamic = 'force-dynamic';

/** Brawl Stars Krillion public pack (no answer keys). Fan-made. */
export async function GET() {
  const pack = getBrawlStarsPack();
  return NextResponse.json({
    mode: 'brawl-stars' as const,
    pack: toBrawlStarsPublicPack(pack),
  });
}
