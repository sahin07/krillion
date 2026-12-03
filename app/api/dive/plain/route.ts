import { NextResponse } from 'next/server';
import { getPlainPack, toPlainPublicPack } from '@/lib/dive/plain';

export const dynamic = 'force-dynamic';

/** Plain Game public pack (no answer keys). */
export async function GET() {
  const pack = getPlainPack();
  return NextResponse.json({
    mode: 'plain' as const,
    pack: toPlainPublicPack(pack),
  });
}
