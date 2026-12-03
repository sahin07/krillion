import { NextResponse } from 'next/server';
import { getUnkrillionPack, toUnkrillionPublicPack } from '@/lib/dive/unkrillion';

export const dynamic = 'force-dynamic';

/** Unkrillion public pack (no answer keys). */
export async function GET() {
  const pack = getUnkrillionPack();
  return NextResponse.json({
    mode: 'unkrillion' as const,
    pack: toUnkrillionPublicPack(pack),
  });
}
