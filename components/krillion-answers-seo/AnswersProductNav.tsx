'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { bodyFont } from '@/lib/fonts';
import { ANSWERS_PRODUCT_PILLS } from '@/lib/krillion-answers-seo/nav';
import { answersTodayPath } from '@/lib/krillion-answers-seo/urls';
import { cn } from '@/lib/utils';

/** Inline header nav — sits between logo and Krillion Games on answers routes. */
export default function AnswersProductNav() {
  const pathname = usePathname();
  const onAnswers =
    pathname === answersTodayPath() ||
    pathname.startsWith(`${answersTodayPath()}/`);

  if (!onAnswers) return null;

  const pills = [
    { id: 'answers', label: 'Answers Today', href: answersTodayPath() },
    ...ANSWERS_PRODUCT_PILLS,
  ];

  return (
    <nav
      aria-label="Krillion products"
      className="min-w-0 flex-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <ul className="flex w-max items-center justify-center gap-1 px-1">
        {pills.map((pill) => {
          const active =
            pill.id === 'answers'
              ? onAnswers
              : pathname === pill.href || pathname.startsWith(`${pill.href}/`);
          return (
            <li key={pill.id} className="shrink-0">
              <Link
                href={pill.href}
                className={cn(
                  bodyFont.className,
                  'inline-flex whitespace-nowrap rounded-full border px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 sm:text-xs',
                  active
                    ? 'border-cyan-600/40 bg-cyan-50 text-cyan-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-white hover:text-slate-950'
                )}
                aria-current={
                  pill.id === 'answers' && onAnswers ? 'page' : undefined
                }
              >
                {pill.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
