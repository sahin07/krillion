import Link from 'next/link';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { buildAnswersSeoFaqs } from '@/lib/krillion-answers-seo/faq';
import type { AnswersDiveDay } from '@/lib/krillion-answers-seo/types';
import {
  answersArchivePath,
  answersTodayPath,
} from '@/lib/krillion-answers-seo/urls';

const POST_FAQ_LINKS = [
  { label: 'Hints', href: '/guides/answers-today' },
  { label: 'Unlimited', href: '/unlimited-krillion' },
  { label: 'Unkrillion', href: '/unkrillion' },
  { label: 'Noillirk', href: '/noillirk' },
  { label: 'Geography', href: '/geography-krillion' },
  { label: 'Themed Packs', href: '/krillion-categories' },
  { label: 'Prompt Index', href: '/krillion-archive' },
  { label: 'Puffer Party', href: '/puffer-party-krillion' },
  { label: 'Wiki / How to Play', href: '/how-to-play-krillion' },
  { label: 'Archive', href: answersArchivePath() },
  { label: 'Answers Today', href: answersTodayPath() },
] as const;

export default function AnswersFaq({ day }: { day: AnswersDiveDay }) {
  const faqs = buildAnswersSeoFaqs(day);

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <p
        className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
      >
        FAQ
      </p>
      <h2
        className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
      >
        Krillion answers FAQ
      </h2>

      <div className="mt-5 space-y-2">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="rounded-xl border border-white/10 bg-[#07122b]/70"
          >
            <summary
              className={`${bodyFont.className} cursor-pointer list-none px-4 py-3 font-semibold text-white`}
            >
              {faq.question}
            </summary>
            <p
              className={`${bodyFont.className} border-t border-white/10 px-4 py-3 text-sm leading-relaxed text-slate-300`}
            >
              {faq.answer}
            </p>
          </details>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-white/10 bg-[#040816]/60 px-4 py-4">
        <p
          className={`${pixelFont.className} text-[7px] tracking-wider text-slate-400`}
        >
          KEEP EXPLORING
        </p>
        <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2">
          {POST_FAQ_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`${bodyFont.className} text-sm font-semibold text-cyan-300 hover:underline`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
