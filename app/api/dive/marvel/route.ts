import { NextRequest, NextResponse } from 'next/server';
import {
  getMarvelPack,
  parseMarvelBank,
  toMarvelPublicPack,
} from '@/lib/dive/marvel';

export const dynamic = 'force-dynamic';

/** Marvel Krillion public pack (no answer keys). ?bank=mixed|mcu|comics */
export async function GET(req: NextRequest) {
  const bank = parseMarvelBank(req.nextUrl.searchParams.get('bank'));
  const pack = getMarvelPack(bank);
  return NextResponse.json({
    mode: 'marvel' as const,
    bank,
    pack: toMarvelPublicPack(pack),
  });
}
