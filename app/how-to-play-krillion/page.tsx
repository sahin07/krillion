import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/how-to-play-krillion';

export const metadata: Metadata = {
  title: 'How to Play Krillion – Rare-Answer Game Guide | KrillionPro',
  description:
    'Learn how to play Krillion on KrillionPro: open prompts, rarity tiers, Daily Dive rules, Unlimited practice, and tips to find rarer valid answers.',
  keywords: [
    'how to play Krillion',
    'Krillion game guide',
    'Krillion rules',
    'rare answer game how to play',
    'Daily Dive guide',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'How to Play Krillion – Rare-Answer Game Guide',
    description:
      'Step-by-step Krillion guide: prompts, timer, rarity scoring, depth, and fair-play tips.',
  },
};

const STEPS = [
  {
    n: '1',
    title: 'Begin the dive',
    body: 'Open Daily Dive (or Unlimited / a themed pack). You get open prompts — for example “Name a bird” or “Name something found in the ocean.”',
  },
  {
    n: '2',
    title: 'Type one answer',
    body: 'Use the countdown for that mode. Submit your answer, or Pass if you are stuck — Pass scores zero and moves on.',
  },
  {
    n: '3',
    title: 'See the reveal',
    body: 'A correct answer lands in a rarity tier. Common picks barely nudge you. Unusual valid picks sink you deeper.',
  },
  {
    n: '4',
    title: 'Finish the dive',
    body: 'After the last prompt you see score, depth (where the mode uses depth), what landed, and often your rarest hit.',
  },
] as const;

const RULES = [
  {
    title: 'Correct is not enough',
    body: 'Multiple answers can be valid. Uncommon accepted answers score more than crowd favorites.',
  },
  {
    title: 'Misses cost points, not history',
    body: 'Wrong, Pass, or timeout scores +0 for that prompt. Earlier points stay.',
  },
  {
    title: 'Aliases welcome',
    body: 'Common spellings and nicknames are accepted when they match the curated bank.',
  },
  {
    title: 'Mute is audio only',
    body: 'Sound and music toggles stop audio. They do not pause or hide the game.',
  },
] as const;

const TIERS = [
  ['Plankton', '10', 'Crowd favorite'],
  ['Too Clever', '15', 'Clever dodge many players still typed'],
  ['Schooler', '30', 'Solid, less obvious'],
  ['Rare', '60', 'Genuinely uncommon'],
  ['Deep Cut', '85', 'Niche / hard to reach'],
  ['One in a Krillion', '100', 'Almost nobody else'],
] as const;

const FAQS = [
  {
    q: 'How do you play Krillion?',
    a: 'Read each open prompt, type a valid answer before the timer ends, and Submit. Uncommon correct answers score higher. Complete all rounds to see your final score (and depth on ocean-style modes).',
  },
  {
    q: 'Is Krillion free to play?',
    a: 'Yes. Play Daily Dive, Unlimited, and themed packs free in the browser on KrillionPro.',
  },
  {
    q: 'What is Daily Dive?',
    a: 'One shared daily rare-answer challenge for everyone — typically eight prompts, twenty seconds each. Same set worldwide that UTC day.',
  },
  {
    q: 'How does rarity scoring work?',
    a: 'Each prompt has a curated answer bank with rarity tiers — not live crowd-count percentages. Accepted answers earn the points for that tier. Wrong answers never score.',
  },
  {
    q: 'Where do the answers come from?',
    a: 'Curated banks per pack, with spelling aliases. There is no chatbot inventing scores. If a correct answer is refused, contact us with the prompt and what you typed.',
  },
  {
    q: 'Where can I practice?',
    a: 'Unlimited Krillion, the Archive, and themed packs (Animal, Science, Sports, and more) let you play anytime without waiting for the next daily.',
  },
  {
    q: 'Do you publish today’s answers?',
    a: 'During a live UTC day we push fair-play hints on the Answers today guide. After you have played (or when you want a full sheet), the Answers Today index at /krillion-answers-today lists ranked labels for that dive. Play first if you still want a clean run.',
  },
  {
    q: 'How is Daily Dive different from themed packs?',
    a: 'Daily Dive is one shared UTC board (typically eight prompts, twenty seconds each) for everyone. Themed packs like History or Animal are play-anytime banks with their own prompts, timers, and sometimes renamed top tiers (e.g. Legend) — same rarity idea, different content.',
  },
] as const;

export default function HowToPlayKrillionPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const howToJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to play Krillion',
    description:
      'Learn how to play the Krillion rare-answer game on KrillionPro: prompts, timer, rarity tiers, and finishing a dive.',
    step: STEPS.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.title,
      text: s.body,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <GuideShell
        eyebrow="How to play"
        title="How to play Krillion"
        lead="Krillion is a rare-answer game: many answers can be correct, and uncommon valid ones score more. This guide covers Daily Dive, scoring, and how to go deeper."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Quick start — four steps
          </h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {STEPS.map((step) => (
              <li
                key={step.n}
                className="rounded-2xl border border-white/10 bg-[#07122b]/70 p-4"
              >
                <p className={`${pixelFont.className} text-[8px] text-cyan-300`}>STEP {step.n}</p>
                <h3 className="mt-2 font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-400">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4">
            <Link
              href="/daily-challenge"
              className="font-semibold text-cyan-300 hover:underline"
            >
              Play Daily Dive →
            </Link>
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Core rules
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {RULES.map((r) => (
              <li
                key={r.title}
                className="rounded-xl border border-[#67e8f9]/20 bg-[#07122b]/60 px-4 py-3"
              >
                <p className="font-semibold text-cyan-200">{r.title}</p>
                <p className="mt-1.5 text-sm text-slate-400">{r.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Where answers come from
          </h2>
          <p className="mt-3">
            Judging checks what you type against a curated bank for that pack — not a live AI
            inventing rarity. Aliases cover common spellings. Missed a correct answer? Write via{' '}
            <Link href="/contact" className="font-semibold text-cyan-300 hover:underline">
              Contact
            </Link>{' '}
            with the prompt and exact text. More context on{' '}
            <Link href="/about" className="font-semibold text-cyan-300 hover:underline">
              About
            </Link>{' '}
            and{' '}
            <Link href="/is-krillion-ai" className="font-semibold text-cyan-300 hover:underline">
              Is Krillion AI?
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Rarity tiers (Daily / Unlimited style)
          </h2>
          <p className="mt-3">
            Ocean-style modes map points to depth (about 10 metres per point). Themed packs may use
            their own tier names with the same idea: rarer accepted answers score more.
          </p>
          <ul className="mt-4 space-y-2">
            {TIERS.map(([name, pts, note]) => (
              <li
                key={name}
                className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3"
              >
                <span className="font-semibold text-white">{name}</span>
                <span className="ml-2 text-cyan-300">{pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            Stuck on the mid tier? Read{' '}
            <Link href="/what-is-too-clever-in-krillion" className="font-semibold text-cyan-300 hover:underline">
              Too Clever tips
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Daily Dive vs themed packs
          </h2>
          <p className="mt-3">
            <strong className="text-white">Daily Dive</strong> is the shared UTC board — same
            prompts for everyone that calendar day, short per-prompt timers, ocean depth scoring.
            <strong className="text-white"> Unlimited</strong> and{' '}
            <strong className="text-white">themed packs</strong> (History, Animal, Sports, Science,
            and more) are play-anytime: their banks do not rotate with the daily, timers can differ,
            and top tiers may use pack names like Legend while still meaning “almost nobody finds
            this.”
          </p>
          <p className="mt-3">
            Practical rule: treat Daily Dive as the comparable social score; treat themed packs as
            training in a domain where the plankton answers are different (tourist capitals in
            Geography, chart-toppers in Music, zoo posters in Animal).
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            One round, walked through
          </h2>
          <p className="mt-3">
            Imagine the prompt is “Name a country that starts and ends with a vowel (Y doesn’t
            count).” Clock starts. The first brain-hit is often India or Australia — valid, but
            shallow (Plankton). A clever-feeling dodge that still fails a filter wastes the
            seconds. A deeper pass brainstorms vowel-bookended names you rarely say aloud — then
            Submit. The reveal shows your tier and points; depth ticks up only for rarer accepted
            labels. That loop — read filters, discard the crowd, submit once — is every Krillion
            round.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Modes to try
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
                Daily Dive
              </Link>{' '}
              — shared challenge each UTC day
            </li>
            <li>
              <Link href="/unlimited-krillion" className="font-semibold text-cyan-300 hover:underline">
                Unlimited Krillion
              </Link>{' '}
              — practice anytime
            </li>
            <li>
              <Link href="/one-in-a-krillion" className="font-semibold text-cyan-300 hover:underline">
                One in a Krillion
              </Link>{' '}
              — rare-hunt flagship
            </li>
            <li>
              <Link href="/krillion-categories" className="font-semibold text-cyan-300 hover:underline">
                Categories
              </Link>{' '}
              /{' '}
              <Link href="/games" className="font-semibold text-cyan-300 hover:underline">
                Games hub
              </Link>{' '}
              — themed packs
            </li>
            <li>
              <Link href="/krillion-archive" className="font-semibold text-cyan-300 hover:underline">
                Krillion Archive
              </Link>{' '}
              — browse dates and questions (no answer spoilers on archive /q pages)
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Tips for rarer answers
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Skip the first famous answer everyone types.</li>
            <li>Prefer specific, less famous, still-valid examples.</li>
            <li>Use the full prompt wording — narrow wording is a hint.</li>
            <li>Do not only race the clock; thinking beats a three-second plankton hit.</li>
            <li>Spell close enough — aliases cover many common variants.</li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-cyan-400/30"
              >
                <summary className="cursor-pointer list-none font-semibold text-white">
                  {item.q}
                </summary>
                <p className={`${bodyFont.className} mt-3 text-sm text-slate-300`}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </GuideShell>
    </>
  );
}
