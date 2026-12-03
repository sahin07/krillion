'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import type { DailyArchiveItem } from '@/lib/dive/daily';

type Props = {
  items: DailyArchiveItem[];
};

export default function ArchiveDailyList({ items }: Props) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = items;
    if (q) {
      list = list.filter(
        (item) =>
          item.date.includes(q) ||
          item.title.toLowerCase().includes(q) ||
          item.packId.toLowerCase().includes(q) ||
          String(item.diveNumber).includes(q)
      );
    }
    const copy = [...list];
    copy.sort((a, b) =>
      sort === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
    );
    return copy;
  }, [items, query, sort]);

  return (
    <div id="archive-list" className="scroll-mt-24">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label className={`${bodyFont.className} block flex-1 text-sm text-slate-300`}>
          <span className="mb-1.5 block font-semibold text-white">Find a daily challenge</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by date, title, or pack id…"
            className="min-h-11 w-full rounded-xl border border-cyan-400/25 bg-black/40 px-4 text-white outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-cyan-300/40"
          />
        </label>
        <label className={`${bodyFont.className} block text-sm text-slate-300`}>
          <span className="mb-1.5 block font-semibold text-white">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as 'newest' | 'oldest')}
            className="min-h-11 rounded-xl border border-cyan-400/25 bg-black/40 px-3 text-white outline-none focus:ring-2 focus:ring-cyan-300/40"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
      </div>

      <ul className="mt-6 space-y-3">
        {filtered.map((item) => (
          <li key={item.date}>
            <Link
              href="/daily-challenge"
              className="group flex flex-col gap-2 rounded-2xl border border-white/10 bg-[#07101f]/90 px-4 py-4 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-cyan-300/45 sm:flex-row sm:items-center sm:justify-between sm:px-5"
            >
              <div>
                <p className={`${pixelFont.className} text-[8px] tracking-wide text-cyan-300`}>
                  {item.isToday ? 'TODAY · UTC' : item.date}
                </p>
                <p className={`${bodyFont.className} mt-1 font-semibold text-white`}>
                  {item.title}
                </p>
                <p className={`${bodyFont.className} mt-1 text-sm text-slate-400`}>
                  Dive #{item.diveNumber} · pack {item.packId}
                  <span className="text-slate-600"> · </span>
                  prompts &amp; answers stay in play (no spoilers here)
                </p>
              </div>
              <span
                className={`${bodyFont.className} inline-flex min-h-10 items-center justify-center rounded-full border border-cyan-300/40 bg-cyan-500/10 px-4 text-sm font-bold text-cyan-100 group-hover:border-cyan-200/70`}
              >
                Play Daily →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className={`${bodyFont.className} mt-6 text-sm text-slate-400`}>
          No daily archive rows match that search.
        </p>
      ) : null}
    </div>
  );
}
