import { NextResponse } from 'next/server';
import { getGridironPack, toGridironPublicPack } from '@/lib/dive/gridiron';

export const dynamic = 'force-dynamic';

/** Gridiron Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getGridironPack();
  return NextResponse.json({
    mode: 'gridiron' as const,
    pack: toGridironPublicPack(pack),
  });
}
