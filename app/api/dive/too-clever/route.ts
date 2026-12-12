import { NextResponse } from 'next/server';
import { getTckPack, toTckPublicPack } from '@/lib/dive/too-clever';

export const dynamic = 'force-dynamic';

/** Too Clever Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getTckPack();
  return NextResponse.json({
    mode: 'too-clever' as const,
    pack: toTckPublicPack(pack),
  });
}
