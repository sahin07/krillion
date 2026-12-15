import { NextResponse } from 'next/server';
import { getFratPack, toFratPublicPack } from '@/lib/dive/frat';

export const dynamic = 'force-dynamic';

/** Frat Krillion public pack (no answer keys). Fan-made campus culture mode. */
export async function GET() {
  const pack = getFratPack();
  return NextResponse.json({
    mode: 'frat' as const,
    pack: toFratPublicPack(pack),
  });
}
