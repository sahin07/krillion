import { NextResponse } from 'next/server';
import { getBiblePack, toBiblePublicPack } from '@/lib/dive/bible';

export const dynamic = 'force-dynamic';

/** Bible Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getBiblePack();
  return NextResponse.json({
    mode: 'bible' as const,
    pack: toBiblePublicPack(pack),
  });
}
