import { NextResponse } from 'next/server';
import { getCountriesPack, toCountriesPublicPack } from '@/lib/dive/countries';

export const dynamic = 'force-dynamic';

/** Countries Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getCountriesPack();
  return NextResponse.json({
    mode: 'countries' as const,
    pack: toCountriesPublicPack(pack),
  });
}
