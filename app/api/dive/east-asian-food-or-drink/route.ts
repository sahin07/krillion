import { NextResponse } from 'next/server';
import {
  getEastAsianFoodOrDrinkPack,
  toEastAsianFoodOrDrinkPublicPack,
} from '@/lib/dive/east-asian-food-or-drink';

export const dynamic = 'force-dynamic';

/** East Asian Food or Drink Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getEastAsianFoodOrDrinkPack();
  return NextResponse.json({
    mode: 'east-asian-food-or-drink' as const,
    pack: toEastAsianFoodOrDrinkPublicPack(pack),
  });
}
