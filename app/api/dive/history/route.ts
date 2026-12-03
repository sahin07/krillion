import { NextResponse } from 'next/server';
import { getHistoryPack, toHistoryPublicPack } from '@/lib/dive/history';

export const dynamic = 'force-dynamic';

/** History Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getHistoryPack();
  return NextResponse.json({
    mode: 'history' as const,
    pack: toHistoryPublicPack(pack),
  });
}
