import { NextResponse } from 'next/server';
import { getUfcPack, toUfcPublicPack } from '@/lib/dive/ufc';

export const dynamic = 'force-dynamic';

/** UFC Krillion public pack (no answer keys). Fan-made MMA trivia. */
export async function GET() {
  const pack = getUfcPack();
  return NextResponse.json({
    mode: 'ufc' as const,
    pack: toUfcPublicPack(pack),
  });
}
