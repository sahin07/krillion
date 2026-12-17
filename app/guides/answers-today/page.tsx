import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';
import { DAILY_PROMPT_SECONDS, DAILY_PROMPTS_PER_DIVE } from '@/lib/dive/types';

const PAGE_PATH = '/guides/answers-today';

export const metadata: Metadata = {
  title: 'Krillion Answers Today | Hints Only (No Spoilers) | KrillionPro',
  description:
    'Fair-play hints for today’s Daily Dive — how scoring works, Too Clever traps, and when to use the full Answers Today index after you play. This guide never dumps live keys in the hero.',
  keywords: [
    'krillion answers today',
    'krillion answers',
    'krillion questions today',
    'one in a krillion answers today',
    'one in a krillion answers',
    'daily krillion hints',
    'krillion today',
    'daily dive tips',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Krillion answers today — hints first, play fair',
    description:
      'Anti-spoiler hints for today’s Daily Dive, plus a clear link to the ranked Answers Today index when you are ready for the full sheet.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const FAQS = [
  {
    q: 'Where can I find Krillion answers today?',
    a: 'Play Daily Dive first for a fair run. This guide stays hints-only. When you want the ranked sheet (gems, tiers, search), open /krillion-answers-today — that is the full Answers Today index, separate from this hints page.',
  },
  {
    q: 'Do you post Krillion questions today with answers?',
    a: 'Prompts appear when you play Daily Dive. This /guides/answers-today page never lists today’s keys in the guide body. The separate Answers Today product indexes accepted labels for the dive after you choose to open it.',
  },
  {
    q: 'What about “one in a krillion answers today”?',
    a: 'That usually means the rarest-tier hits. Earn them in-play when you can; the Answers Today index lists featured 100-pt gems for the dive if you are checking a finished board.',
  },
  {
    q: 'Is this the same as /krillion-answers-today?',
    a: 'No. This page is the hints-only fair-play guide. /krillion-answers-today is the ranked answer index for the current (or dated) dive — use it when spoilers are acceptable for you.',
  },
  {
    q: 'How can I improve without spoilers?',
    a: 'Read the Too Clever guide, practice on Unlimited, and use the clock to hunt a rarer valid answer instead of the first clever one.',
  },
  {
    q: 'Is the Krillion Archive a spoiler dump?',
    a: 'No. Archive /q pages list prompts with strategy tips only — no answer banks.',
  },
  {
    q: 'Where else should I look for Krillion answers?',
    a: 'Anti-spoiler policy and hubs: /krillion-answers. Hints guide: this page. Full ranked sheet: /krillion-answers-today.',
  },
] as const;

function utcDateLabel(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

export default function AnswersTodayGuidePage() {
  const today = utcDateLabel();

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <GuideShell
        eyebrow="Answers today · Hints guide"
        title="Krillion answers today — hints first"
        lead="If you searched for today’s answers, Krillion questions today, or one in a krillion answers today: play fair first. This page is strategy and scoring help — not the ranked dump."
      >
        <section className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-amber-300`}>
            HINTS GUIDE · {today} UTC
          </p>
          <p className="mt-2 text-sm sm:text-base">
            <strong className="text-white">This page never lists today’s keys in the guide.</strong>{' '}
            Play{' '}
            <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
              Daily Dive
            </Link>{' '}
            for a clean run. When you want the full ranked sheet (gems, tiers, search), open the
            separate{' '}
            <Link
              href="/krillion-answers-today"
              className="font-semibold text-cyan-300 hover:underline"
            >
              Answers Today index
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Hints guide vs Answers Today index
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-white">This page (/guides/answers-today)</strong> — fair-play
              hints, scoring ladder, Too Clever warnings. No live answer list in the article.
            </li>
            <li>
              <strong className="text-white">Answers Today (/krillion-answers-today)</strong> — the
              ranked index for the dive: 100-pt gems, tier lists, progressive hints, and search.
              Use it after you have played or when spoilers are fine for you.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Too Clever vs deep hit (no live spoilers)
          </h2>
          <p className="mt-3">
            Example shape only: prompt says a country must start and end with a vowel, and Y does
            not count. <strong className="text-white">India</strong> feels smart and still sits
            shallow (Plankton). A deeper pass hunts vowel-bookended names most players never say —
            that is the gap between Too Clever/Plankton and One in a Krillion. Same pattern on
            “round thing with a hole” (donut vs Yap stone money) or “wear on your head” (hat vs
            ritual headgear): discard the tourist answer, then dig.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What people usually mean by “answers today”
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-white">Krillion answers today</strong> — often a request for
              today’s keys. Play first; then use the Answers Today index if you want the sheet.
            </li>
            <li>
              <strong className="text-white">Krillion questions today</strong> — the prompts
              themselves. You see them in Daily Dive when you play.
            </li>
            <li>
              <strong className="text-white">One in a krillion answers today</strong> — the rarest
              tier hits. Earn them in-game when you can; the index lists featured gems per dive.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What “today” means here
          </h2>
          <p className="mt-3">
            <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
              Daily Dive
            </Link>{' '}
            uses one shared prompt set per <strong className="text-white">UTC calendar day</strong>.
            Everyone gets the same {DAILY_PROMPTS_PER_DIVE} prompts and a {DAILY_PROMPT_SECONDS}
            -second clock. Your score and depth are comparable with friends who also played fair.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Fair-play hints (no answers)
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Many answers can be valid — pick uncommon correct ones for more depth.</li>
            <li>
              If the reveal says <strong className="text-white">Too Clever</strong>, you were smart
              but not rare — see the{' '}
              <Link href="/what-is-too-clever-in-krillion" className="font-semibold text-cyan-300 hover:underline">
                Too Clever guide
              </Link>
              .
            </li>
            <li>Pass or timeout is +0; the dive continues either way.</li>
            <li>Aliases and close spellings often count when they match the bank.</li>
            <li>
              Want more practice without waiting for tomorrow? Use{' '}
              <Link
                href="/unlimited-krillion"
                className="font-semibold text-cyan-300 hover:underline"
              >
                Unlimited
              </Link>
              .
            </li>
            <li>
              Chasing the brand punchline? Play{' '}
              <Link
                href="/one-in-a-krillion"
                className="font-semibold text-cyan-300 hover:underline"
              >
                One in a Krillion
              </Link>{' '}
              — still no spoiler keys for today’s daily.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            How scoring works today
          </h2>
          <p className="mt-3">
            Same ladder every day: Plankton → Too Clever → Schooler → Rare → Deep Cut → One in a
            Krillion. Points become depth (10 metres per point). Wrong answers, blanks, and passes
            score zero — they never unlock a hidden answer list on this site.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Play instead of spoil
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/daily-challenge"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-[#e9d5ff] bg-gradient-to-r from-[#6d28d9] via-[#3730a3] to-[#0e7490] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play today’s Daily Dive
            </Link>
            <Link
              href="/unlimited-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border border-cyan-300/50 bg-[#07122b]/85 px-6 py-2.5 text-sm font-semibold text-cyan-100`}
            >
              Practice Unlimited
            </Link>
            <Link
              href="/krillion-answers-today"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-100`}
            >
              Full Answers Today index
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/70 px-5 py-4 open:border-cyan-400/30"
              >
                <summary
                  className={`${bodyFont.className} cursor-pointer list-none font-semibold text-white`}
                >
                  {item.q}
                </summary>
                <p className="mt-3 text-sm text-slate-300">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </GuideShell>
    </>
  );
}
