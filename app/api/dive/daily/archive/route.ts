import { NextResponse } from 'next/server';
import { DAILY_ARCHIVE_DAYS, listDailyArchiveItems } from '@/lib/dive/daily';

export const dynamic = 'force-dynamic';

/** Recent Daily Dive archive metadata (no prompts / no answers). */
export async function GET() {
  const { today, items } = listDailyArchiveItems(DAILY_ARCHIVE_DAYS);
  return NextResponse.json({ today, items });
}
