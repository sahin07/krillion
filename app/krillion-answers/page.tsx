import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/krillion-answers';

export const metadata: Metadata = {
  title: 'Krillion Answers | Hints Hub (No Spoilers) | KrillionPro',
  description:
    'Looking for Krillion answers? We never publish answer dumps or Daily Dive spoilers. Use this hub for fair-play hints, scoring help, archive browsing, and play links — no keys, no lists.',
  keywords: [
    'krillion answers',
    'krillion answer',
    'one in a krillion answers',
    'krillion answers today',
    'krillion spoilers',
    'daily krillion answers',
    'krillion hints',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Krillion answers — hints hub, never spoilers',
    description:
      'Anti-spoiler hub for Krillion answers searches. Play fair, practice Unlimited, browse the archive without answer dumps.',
  },
};

const FAQS = [
  {
    q: 'Where are the Krillion answers?',
    a: 'Inside the games, when you submit. KrillionPro does not publish answer keys, Daily Dive spoilers, or “answers today” dumps.',
  },
  {
    q: 'Is there a Krillion answers list for today?',
    a: 'No. See our Answers today guide for fair-play hints only. The live keys stay in Daily Dive.',
  },
  {
    q: 'What does “one in a krillion answers” mean?',
    a: 'Usually the rarest scoring band — or the playable One in a Krillion mode. It is not a public answer sheet.',
  },
  {
    q: 'Can I browse old questions?',
    a: 'Yes, in the Krillion Archive — dates and safe question browsing without dumping today’s live answers.',
  },
  {
    q: 'How do I get better answers without cheating?',
    a: 'Read Too Clever tips, practice Unlimited, and aim past the first clever-but-common pick.',
  },
] as const;

const HUB_CARDS = [
  {
    href: '/guides/answers-today',
    title: 'Answers today (hints)',
    body: 'UTC daily framing, fair-play hints, scoring ladder — still zero spoilers.',
  },
  {
    href: '/what-is-too-clever-in-krillion',
    title: 'Too Clever tips',
    body: 'Why clever-but-common answers stall depth, and how to dig rarer.',
  },
  {
    href: '/daily-challenge',
    title: 'Play Daily Dive',
    body: 'Today’s shared board — earn answers by playing, not by reading a dump.',
  },
  {
    href: '/unlimited-krillion',
    title: 'Unlimited practice',
    body: 'Free endless dives when you want more reps without waiting for tomorrow.',
  },
  {
    href: '/one-in-a-krillion',
    title: 'One in a Krillion (play)',
    body: 'Playable rare-hunt mode for the brand punchline — not a spoiler sheet.',
  },
  {
    href: '/krillion-archive',
    title: 'Krillion Archive',
    body: 'Past dates and question browser. Safe catalog — no answer dumps.',
  },
] as const;

export default function KrillionAnswersHubPage() {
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
        eyebrow="Answers hub · No spoilers"
        title="Krillion answers"
        lead="People search “Krillion answers” when they want keys. We give a hub instead: how scoring works, where to practice, and a hard no on spoilers."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <section className="rounded-2xl border border-rose-400/35 bg-rose-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-rose-300`}>
            POLICY
          </p>
          <p className="mt-2 text-sm sm:text-base">
            <strong className="text-white">KrillionPro never publishes answer dumps.</strong> Not
            for Daily Dive, not for themed modes, not “for SEO.” If another site lists today’s
            keys, that is not us — and it spoils the shared board.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What this hub is for
          </h2>
          <p className="mt-3">
            Catch-all for <strong className="text-white">krillion answers</strong>,{' '}
            <strong className="text-white">one in a krillion answers</strong>, and similar
            searches. From here you can jump to today’s hint page, scoring tips, play modes, or the
            archive — all without a spoiler sheet.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Start here
          </h2>
          <ul className="mt-4 space-y-3">
            {HUB_CARDS.map((card) => (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="block rounded-2xl border border-white/10 bg-[#07122b]/85 p-5 transition-colors hover:border-cyan-400/40"
                >
                  <h3
                    className={`${pixelFont.className} text-sm leading-snug text-white sm:text-base`}
                  >
                    {card.title}
                  </h3>
                  <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>{card.body}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            How answers actually work
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5">
            <li>You type one answer per prompt against a curated bank.</li>
            <li>Valid hits land in rarity tiers — uncommon correct picks score more.</li>
            <li>Wrong, blank, or pass = zero. The dive continues.</li>
            <li>We never unlock a public key list because you missed a round.</li>
          </ol>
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

        <section>
          <div className="mt-2 flex flex-wrap gap-3">
            <Link
              href="/daily-challenge"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-[#e9d5ff] bg-gradient-to-r from-[#6d28d9] via-[#3730a3] to-[#0e7490] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play Daily Dive
            </Link>
            <Link
              href="/guides/answers-today"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border border-cyan-300/50 bg-[#07122b]/85 px-6 py-2.5 text-sm font-semibold text-cyan-100`}
            >
              Today’s hints page
            </Link>
          </div>
        </section>
      </GuideShell>
    </>
  );
}
