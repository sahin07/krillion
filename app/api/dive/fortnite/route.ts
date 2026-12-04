import { NextResponse } from 'next/server';
import { getFortnitePack, toFortnitePublicPack } from '@/lib/dive/fortnite';

export const dynamic = 'force-dynamic';

/** Fortnite Krillion public pack (no answer keys). Fan-made. */
export async function GET() {
  const pack = getFortnitePack();
  return NextResponse.json({
    mode: 'fortnite' as const,
    pack: toFortnitePublicPack(pack),
  });
}
