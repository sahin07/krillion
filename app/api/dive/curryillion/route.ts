import { NextResponse } from 'next/server';
import { getCurryillionPack, toCurryillionPublicPack } from '@/lib/dive/curryillion';

export const dynamic = 'force-dynamic';

/** Curryillion public pack (no answer keys). Global curry rarity mode. */
export async function GET() {
  const pack = getCurryillionPack();
  return NextResponse.json({
    mode: 'curryillion' as const,
    pack: toCurryillionPublicPack(pack),
  });
}
