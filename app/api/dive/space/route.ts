import { NextResponse } from 'next/server';
import { getSpacePack, toSpacePublicPack } from '@/lib/dive/space';

export const dynamic = 'force-dynamic';

/** Space Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getSpacePack();
  return NextResponse.json({
    mode: 'space' as const,
    pack: toSpacePublicPack(pack),
  });
}
