import { NextResponse } from 'next/server';
import { getBasketballPack, toBasketballPublicPack } from '@/lib/dive/basketball';

export const dynamic = 'force-dynamic';

/** Basketball Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getBasketballPack();
  return NextResponse.json({
    mode: 'basketball' as const,
    pack: toBasketballPublicPack(pack),
  });
}
