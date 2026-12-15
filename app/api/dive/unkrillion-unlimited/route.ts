import { NextResponse } from 'next/server';
import {
  getUnkrillionUnlimitedPack,
  toUnkrillionUnlimitedPublicPack,
} from '@/lib/dive/unkrillion-unlimited';

export const dynamic = 'force-dynamic';

/** Unkrillion Unlimited public pack (no answer keys). Endless pool. */
export async function GET() {
  const pack = getUnkrillionUnlimitedPack();
  return NextResponse.json({
    mode: 'unkrillion-unlimited' as const,
    pack: toUnkrillionUnlimitedPublicPack(pack),
  });
}
