'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import {
  ARCHIVE_CATEGORIES,
  type ArchiveCategoryId,
  type ArchiveQuestion,
} from '@/lib/archive/catalog';

type Props = {
  questions: ArchiveQuestion[];
};

type SortKey = 'newest' | 'alpha';

export default function ArchiveQuestionBrowser({ questions }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ArchiveCategoryId | 'all'>('all');
  const [sort, setSort] = useState<SortKey>('newest');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = questions;
    if (category !== 'all') {
      list = list.filter((item) => item.category === category);
    }
    if (q) {
      list = list.filter(
        (item) =>
          item.prompt.toLowerCase().includes(q) ||
          item.packTitle.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q)
      );
    }
    const copy = [...list];
    if (sort === 'newest') {
      copy.sort((a, b) => b.recency - a.recency || a.prompt.localeCompare(b.prompt));
    } else {
      copy.sort((a, b) => a.prompt.localeCompare(b.prompt));
    }
    return copy;
  }, [questions, query, category, sort]);

  return (
    <div id="browse-questions" className="scroll-mt-24">
      <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <label className={`${bodyFont.className} block text-sm text-slate-300`}>
          <span className="mb-1.5 block font-semibold text-white">Search by question</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type part of a question…"
            className="min-h-11 w-full rounded-xl border border-cyan-400/25 bg-black/40 px-4 text-white outline-none placeholder:text-slate-500 focus:ring-2 focus:ring-cyan-300/40"
          />
        </label>
        <label className={`${bodyFont.className} block text-sm text-slate-300`}>
          <span className="mb-1.5 block font-semibold text-white">Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ArchiveCategoryId | 'all')}
            className="min-h-11 w-full rounded-xl border border-cyan-400/25 bg-black/40 px-3 text-white outline-none focus:ring-2 focus:ring-cyan-300/40"
          >
            <option value="all">All categories</option>
            {ARCHIVE_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
        <label className={`${bodyFont.className} block text-sm text-slate-300`}>
          <span className="mb-1.5 block font-semibold text-white">Sort</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="min-h-11 w-full rounded-xl border border-cyan-400/25 bg-black/40 px-3 text-white outline-none focus:ring-2 focus:ring-cyan-300/40"
          >
            <option value="newest">Newest additions</option>
            <option value="alpha">A–Z</option>
          </select>
        </label>
      </div>

      <p className={`${bodyFont.className} mt-3 text-sm text-slate-400`}>
        Showing {filtered.length} question{filtered.length === 1 ? '' : 's'}. Answer lists and
        rarity scores are not published here — open a detail page, then play the mode.
      </p>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {filtered.slice(0, 48).map((item) => (
          <li key={item.slug}>
            <Link
              href={`/krillion-archive/q/${item.slug}`}
              className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#07101f]/90 px-4 py-4 transition-[border-color,transform] hover:-translate-y-0.5 hover:border-cyan-300/45"
            >
              <p className={`${pixelFont.className} text-[8px] tracking-wide text-cyan-300`}>
                {item.categoryLabel}
              </p>
              <p className={`${bodyFont.className} mt-2 font-semibold leading-snug text-white`}>
                {item.prompt}
              </p>
              <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                {item.packTitle}
                <span className="text-slate-600"> · </span>
                No recorded answers shown
              </p>
              <span className={`${bodyFont.className} mt-3 text-sm font-bold text-cyan-200`}>
                View details →
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length > 48 ? (
        <p className={`${bodyFont.className} mt-4 text-sm text-slate-500`}>
          Showing the first 48 matches — refine search or category to narrow results.
        </p>
      ) : null}

      {filtered.length === 0 ? (
        <p className={`${bodyFont.className} mt-6 text-sm text-slate-400`}>
          No questions match that search.
        </p>
      ) : null}
    </div>
  );
}
