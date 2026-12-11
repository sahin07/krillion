import { NextResponse } from 'next/server';
import {
  getEastAsianFoodPack,
  toEastAsianFoodPublicPack,
} from '@/lib/dive/east-asian-food';

export const dynamic = 'force-dynamic';

/** East Asian Food Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getEastAsianFoodPack();
  return NextResponse.json({
    mode: 'east-asian-food' as const,
    pack: toEastAsianFoodPublicPack(pack),
  });
}
