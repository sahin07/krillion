import { NextResponse } from 'next/server';
import { getSoccerPack, toSoccerPublicPack } from '@/lib/dive/soccer';

export const dynamic = 'force-dynamic';

/** Soccer Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getSoccerPack();
  return NextResponse.json({
    mode: 'soccer' as const,
    pack: toSoccerPublicPack(pack),
  });
}
