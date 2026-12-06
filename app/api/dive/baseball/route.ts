import { NextResponse } from 'next/server';
import { getBaseballPack, toBaseballPublicPack } from '@/lib/dive/baseball';

export const dynamic = 'force-dynamic';

/** Baseball Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getBaseballPack();
  return NextResponse.json({
    mode: 'baseball' as const,
    pack: toBaseballPublicPack(pack),
  });
}
