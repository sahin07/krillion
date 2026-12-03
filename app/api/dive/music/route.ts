import { NextResponse } from 'next/server';
import { getMusicPack, toMusicPublicPack } from '@/lib/dive/music';

export const dynamic = 'force-dynamic';

/** Music Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getMusicPack();
  return NextResponse.json({
    mode: 'music' as const,
    pack: toMusicPublicPack(pack),
  });
}
