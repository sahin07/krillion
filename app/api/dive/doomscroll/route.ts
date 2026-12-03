import { NextResponse } from 'next/server';
import { getDoomscrollPack, toDoomscrollPublicPack } from '@/lib/dive/doomscroll';

export const dynamic = 'force-dynamic';

/** Doomscrolling Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getDoomscrollPack();
  return NextResponse.json({
    mode: 'doomscroll' as const,
    pack: toDoomscrollPublicPack(pack),
  });
}
