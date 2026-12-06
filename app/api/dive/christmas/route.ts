import { NextResponse } from 'next/server';
import { getChristmasPack, toChristmasPublicPack } from '@/lib/dive/christmas';

export const dynamic = 'force-dynamic';

/** Christmas Krillion public pack (no answer keys). Fan-made. */
export async function GET() {
  const pack = getChristmasPack();
  return NextResponse.json({
    mode: 'christmas' as const,
    pack: toChristmasPublicPack(pack),
  });
}
