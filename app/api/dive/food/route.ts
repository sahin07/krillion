import { NextResponse } from 'next/server';
import { getFoodPack, toFoodPublicPack } from '@/lib/dive/food';

export const dynamic = 'force-dynamic';

/** Food Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getFoodPack();
  return NextResponse.json({
    mode: 'food' as const,
    pack: toFoodPublicPack(pack),
  });
}
