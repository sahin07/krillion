import { NextResponse } from 'next/server';
import { getWonderhopPack, toWonderhopPublicPack } from '@/lib/dive/wonderhop';

export const dynamic = 'force-dynamic';

/** WonderHop public pack (no answer keys). */
export async function GET() {
  const pack = getWonderhopPack();
  return NextResponse.json({
    mode: 'wonderhop' as const,
    pack: toWonderhopPublicPack(pack),
  });
}
