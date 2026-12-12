import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import type { AnswersArchiveItem } from '@/lib/krillion-answers-seo/types';
import { formatLongDate, formatShortDate } from '@/lib/krillion-answers-seo/format';
import { answersDayPath } from '@/lib/krillion-answers-seo/urls';

export default function PastAnswersTable({
  items,
  caption = 'Past Daily Dive One in a Krillion answers by UTC date',
}: {
  items: AnswersArchiveItem[];
  caption?: string;
}) {
  if (items.length === 0) {
    return (
      <p className={`${bodyFont.className} text-sm text-slate-400`}>
        No past answer days indexed yet.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className={`${bodyFont.className} w-full min-w-[720px] border-collapse text-left text-sm`}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-cyan-400/20 bg-cyan-500/10 text-[11px] uppercase tracking-wider text-cyan-200/90">
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">
              Date
            </th>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">
              Dive
            </th>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">
              Prompts
            </th>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">
              Indexed
            </th>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">
              One in a Krillion answers
            </th>
            <th scope="col" className="px-3 py-3 font-semibold sm:px-4">
              Sheet
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, i) => (
            <tr
              key={item.date}
              className={
                i % 2 === 0
                  ? 'border-b border-white/5 bg-black/20'
                  : 'border-b border-white/5 bg-black/35'
              }
            >
              <th
                scope="row"
                className="whitespace-nowrap px-3 py-3.5 align-top font-semibold text-white sm:px-4"
              >
                <span className="block">{formatShortDate(item.date)}</span>
                <span className="mt-0.5 block text-xs font-normal text-slate-400">
                  {formatLongDate(item.date)}
                </span>
              </th>
              <td className="whitespace-nowrap px-3 py-3.5 align-top text-cyan-200 sm:px-4">
                #{item.diveNumber}
              </td>
              <td className="px-3 py-3.5 align-top text-slate-300 sm:px-4">
                {item.promptCount}
              </td>
              <td className="px-3 py-3.5 align-top text-slate-300 sm:px-4">
                {item.answersIndexed.toLocaleString('en-US')}
              </td>
              <td className="px-3 py-3.5 align-top sm:px-4">
                {item.gems.length > 0 ? (
                  <ol className="space-y-1 text-slate-200">
                    {item.gems.map((gem, idx) => (
                      <li key={`${item.date}-${idx}`} className="flex gap-2">
                        <span
                          className={`${pixelFont.className} shrink-0 pt-0.5 text-[7px] text-cyan-400/80`}
                        >
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{gem}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <span className="text-slate-500">—</span>
                )}
              </td>
              <td className="whitespace-nowrap px-3 py-3.5 align-top sm:px-4">
                <Link
                  href={answersDayPath(item.date)}
                  className="font-semibold text-cyan-300 hover:underline"
                >
                  Open →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
