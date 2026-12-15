import { NextResponse } from 'next/server';
import { getZebraPack, toZebraPublicPack } from '@/lib/dive/zebra';

export const dynamic = 'force-dynamic';

/** Zebra Krillion public pack (no answer keys). Zebra + savanna wildlife mode. */
export async function GET() {
  const pack = getZebraPack();
  return NextResponse.json({
    mode: 'zebra' as const,
    pack: toZebraPublicPack(pack),
  });
}
