import { NextRequest, NextResponse } from 'next/server';
import {
  getVariantDailyPackForDate,
  listVariantDailyArchiveItems,
  msUntilNextUtcMidnight,
  toVariantDailyPublicPack,
  utcDateKey,
  VARIANT_DAILY_CONFIG,
} from '@/lib/dive/variant-daily';

export const dynamic = 'force-dynamic';

function parseUtcDate(raw: string | null): Date | null {
  if (!raw) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  const d = new Date(`${raw}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  return d;
}

/** Today's (or archive) Variant Daily prompt — no answer key. */
export async function GET(req: NextRequest) {
  const today = new Date();
  const todayKey = utcDateKey(today);
  const archiveOnly = req.nextUrl.searchParams.get('archive') === '1';

  if (archiveOnly) {
    const { today: t, items } = listVariantDailyArchiveItems();
    return NextResponse.json({ today: t, items });
  }

  const requested = parseUtcDate(req.nextUrl.searchParams.get('date'));

  let day = today;
  let date = todayKey;
  let practice = false;

  if (requested) {
    const key = utcDateKey(requested);
    const oldest = new Date(today);
    oldest.setUTCDate(oldest.getUTCDate() - 60);
    if (key > todayKey) {
      return NextResponse.json({ error: 'Future daily not available' }, { status: 400 });
    }
    if (requested < oldest) {
      return NextResponse.json({ error: 'Archive window exceeded' }, { status: 400 });
    }
    day = requested;
    date = key;
    practice = key !== todayKey;
  }

  const pack = getVariantDailyPackForDate(day);
  const publicPack = toVariantDailyPublicPack(pack, { date });

  return NextResponse.json({
    date,
    practice,
    mode: 'variant-daily' as const,
    resetInMs: practice ? null : msUntilNextUtcMidnight(today),
    config: {
      promptSeconds: VARIANT_DAILY_CONFIG.promptSeconds,
      promptsPerDive: VARIANT_DAILY_CONFIG.promptsPerDive,
      label: VARIANT_DAILY_CONFIG.label,
    },
    pack: publicPack,
    category: pack.category,
  });
}
