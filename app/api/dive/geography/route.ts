import { NextResponse } from 'next/server';
import { getGeographyPack, toGeographyPublicPack } from '@/lib/dive/geography';

export const dynamic = 'force-dynamic';

/** Geography Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getGeographyPack();
  return NextResponse.json({
    mode: 'geography' as const,
    pack: toGeographyPublicPack(pack),
  });
}
