import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/medrare';

export const metadata: Metadata = {
  title: 'Medrare – Medical × Rare Answers | KrillionPro Brand Explainer',
  description:
    'What is Medrare? The Medical×rare brand angle on KrillionPro: how uncommon clinical vocabulary scores in Medical Krillion, rarity tips, and how Medrare relates to rare-answer play. Free browser trivia.',
  keywords: [
    'medrare',
    'medrare krillion',
    'medrare meaning',
    'medical rare answers',
    'medical krillion',
    'clinical rarity trivia',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Medrare – Medical × Rare Answers | KrillionPro',
    description:
      'Medrare is the Medical×rare brand explainer on KrillionPro — uncommon clinical answers, rarity scoring, and the path into Medical Krillion.',
  },
};

const FAQS = [
  {
    q: 'What is Medrare?',
    a: 'Medrare is KrillionPro’s Medical×rare brand label: the idea that uncommon but valid clinical / medical vocabulary scores higher in rare-answer play. The live game for that idea is Medical Krillion.',
  },
  {
    q: 'Is Medrare a separate game from Medical Krillion?',
    a: 'No. Medrare is the brand / search explainer. Medical Krillion is the playable seven-round rare-answer dive with curated clinical banks.',
  },
  {
    q: 'How does Medrare scoring work?',
    a: 'Same KrillionPro pattern: many answers can be valid; uncommon curated hits score more. Common textbook first-answers stay mid-tier even when correct.',
  },
  {
    q: 'Do I need to be a doctor to play?',
    a: 'No. Medical Krillion rewards careful valid vocabulary, not a medical license. Wrong or unsafe guesses score zero — rarity never overrides validity.',
  },
  {
    q: 'Is Medrare affiliated with a medical school or product?',
    a: 'No. It is an original recreational rare-answer brand on KrillionPro. Not clinical advice.',
  },
  {
    q: 'Where should I play if I searched Medrare?',
    a: 'Open Medical Krillion for the playable dive, or start with How to play Krillion and Too Clever tips if you are new to rarity scoring.',
  },
] as const;

const LANES = [
  {
    title: 'Anatomy that isn’t the first bone',
    body: 'Crowd answers name the famous structures. Quieter but real anatomy often sits deeper when the bank includes it.',
  },
  {
    title: 'Instruments & tools',
    body: 'The scalpel everyone knows is mid. Less-cited instruments and clinical tools dig rarer when valid.',
  },
  {
    title: 'Pharmacology language',
    body: 'Class names and quieter drug families can outscore the single most famous brand everyone types first.',
  },
  {
    title: 'Signs, suffixes, systems',
    body: 'Prefix/suffix thinking and system-level terms reward players who go past the first flashcard.',
  },
] as const;

export default function MedrarePage() {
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
        eyebrow="Medical × Rare"
        title="Medrare"
        lead="Medrare is the Medical×rare brand angle on KrillionPro: valid clinical vocabulary where uncommon correct answers score more. This page explains the idea; Medical Krillion is where you play it."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <section className="rounded-2xl border border-teal-400/35 bg-teal-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-teal-300`}>
            SHORT ANSWER
          </p>
          <p className="mt-2 text-sm sm:text-base">
            <strong className="text-white">Medrare</strong> = medical knowledge + rare-answer
            scoring. Not a hospital product. Not clinical advice. A KrillionPro brand word for
            hunting uncommon <strong className="text-white">valid</strong> medical answers.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What Medrare means on KrillionPro
          </h2>
          <p className="mt-3">
            People searching <em>medrare</em> usually want the medical rare-answer vibe: open
            prompts, curated banks, and points that reward going past the first flashcard answer.
            On this site that product is{' '}
            <Link href="/medical-krillion" className="font-semibold text-cyan-300 hover:underline">
              Medical Krillion
            </Link>
            — a playable dive with rarity tiers, a clock, and themed clinical categories.
          </p>
          <p className="mt-3">
            Medrare is the independent explainer for that search intent. It is content-rich on its
            own: meaning, rarity lanes, tips, FAQ, and clear play CTAs. It is not a thin redirect
            stub and it never dumps Daily Dive answers.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            How Medical×rare scoring works
          </h2>
          <p className="mt-3">
            KrillionPro packs use curated banks — not a live crowd vote on every keystroke. A prompt
            might accept many correct answers; each accepted hit maps to a tier. Common correct
            answers keep you shallow. Uncommon valid ones sink deeper. The top band is the One in a
            Krillion / Legend idea: still correct, almost nobody’s first instinct.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {LANES.map((lane) => (
              <li
                key={lane.title}
                className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3"
              >
                <p className="font-semibold text-teal-200">{lane.title}</p>
                <p className="mt-1.5 text-sm text-slate-400">{lane.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Tips for Medrare-style answers
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            <li>
              <strong className="text-white">Skip the poster child term.</strong> If every first-year
              textbook leads with it, pause and ask what else is still valid.
            </li>
            <li>
              <strong className="text-white">Validity first.</strong> Made-up Latin never scores.
              Rarity without correctness is a miss.
            </li>
            <li>
              <strong className="text-white">Use aliases carefully.</strong> Banks accept common
              spellings and synonyms — but only when curated.
            </li>
            <li>
              <strong className="text-white">Watch the clock on live dives.</strong> Rare is the goal;
              empty submits are not.
            </li>
            <li>
              <strong className="text-white">Read Too Clever.</strong> Clever-but-common is the trap
              that keeps depth flat in every medical prompt.
            </li>
          </ol>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Play Medrare now</h2>
          <p className="mt-3">
            The live Medical×rare dive is Medical Krillion. Practice the same rarity muscle on Daily
            Dive and Unlimited anytime.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/medical-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-[#e9d5ff] bg-gradient-to-r from-[#0f766e] via-[#0e7490] to-[#3730a3] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play Medical Krillion
            </Link>
            <Link
              href="/daily-challenge"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-teal-300/50 bg-black/40 px-6 py-2.5 text-sm font-bold text-teal-100`}
            >
              Daily Dive
            </Link>
            <Link
              href="/science-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-cyan-300/40 bg-black/40 px-6 py-2.5 text-sm font-bold text-cyan-100`}
            >
              Science Krillion
            </Link>
            <Link
              href="/how-to-play-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100`}
            >
              How to play
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Medrare vs Medical Krillion
          </h2>
          <p className="mt-3">
            <strong className="text-white">Medrare</strong> is the brand / SEO explainer for the
            Medical×rare idea. <strong className="text-white">Medical Krillion</strong> is the
            playable mode with screenshots, timer, submit/pass, and curated tiers. Search either
            phrase and you should land on honest, related pages — not thin duplicate stubs.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Related guides</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <Link href="/medical-krillion" className="font-semibold text-cyan-300 hover:underline">
                Medical Krillion
              </Link>{' '}
              — playable clinical rarity dive
            </li>
            <li>
              <Link href="/guides/too-clever" className="font-semibold text-cyan-300 hover:underline">
                Too Clever tips
              </Link>{' '}
              — escaping clever-but-common answers
            </li>
            <li>
              <Link href="/science-krillion" className="font-semibold text-cyan-300 hover:underline">
                Science Krillion
              </Link>{' '}
              — STEM rarity sibling
            </li>
            <li>
              <Link href="/what-is-a-krillion" className="font-semibold text-cyan-300 hover:underline">
                What is a Krillion?
              </Link>{' '}
              — meaning of the word and the game
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-teal-400/30"
              >
                <summary className="cursor-pointer list-none font-semibold text-white">
                  {item.q}
                </summary>
                <p className={`${bodyFont.className} mt-3 text-sm text-slate-300`}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <p className={`${bodyFont.className} text-sm text-slate-500`}>
          Recreational trivia only. Medrare / Medical Krillion is not medical advice, diagnosis, or
          training material.
        </p>
      </GuideShell>
    </>
  );
}
