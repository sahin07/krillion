import { NextResponse } from 'next/server';
import { getDeltarunePack, toDeltarunePublicPack } from '@/lib/dive/deltarune';

export const dynamic = 'force-dynamic';

/** Deltarune Krillion public pack (no answer keys). */
export async function GET() {
  const pack = getDeltarunePack();
  return NextResponse.json({
    mode: 'deltarune' as const,
    pack: toDeltarunePublicPack(pack),
  });
}
