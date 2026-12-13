import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/what-is-too-clever-in-krillion';

export const metadata: Metadata = {
  title: 'What Is Too Clever in Krillion? Meaning & Scoring | KrillionPro',
  description:
    'What is Too Clever in Krillion? What does Too Clever mean? It is the 15-point clever-but-common rarity tier — why “krillion too clever” scores shallow, and how to dig rarer.',
  keywords: [
    'what is too clever in krillion',
    'what is a too clever in krillion',
    'what does too clever mean in krillion',
    'krillion too clever',
    'too clever krillion',
    'too clever meaning krillion',
    'too clever tier',
    'krillion scoring',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'article',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'What Is Too Clever in Krillion?',
    description:
      'Too Clever is the 15-point clever-but-common rarity band in Krillion. Meaning, scoring, and how to climb past it.',
  },
};

const FAQS = [
  {
    q: 'What is Too Clever in Krillion?',
    a: 'Too Clever is a rarity tier worth 15 points (about 150 m of depth). Your answer is valid and a bit smarter than the obvious crowd pick, but enough players still type it that you barely sink.',
  },
  {
    q: 'What is a Too Clever in Krillion?',
    a: 'A “Too Clever” answer is any accepted label that lands in that 15-pt band — witty or slightly sideways, yet still common enough that it is not Rare, Deep Cut, or One in a Krillion.',
  },
  {
    q: 'What does Too Clever mean in Krillion?',
    a: 'It means you dodged the Plankton (10-pt) crowd favorite, but stopped at the second-most-popular clever idea. Correct, clever, and still shallow on the depth ladder.',
  },
  {
    q: 'What does “krillion too clever” mean on my results?',
    a: 'The reveal labeled your submit as Too Clever — mid-low scoring. Better than a miss or Plankton, but not trench territory. Dig for something more specific or less famous next time.',
  },
  {
    q: 'Is Too Clever a bad score?',
    a: 'It is better than Plankton (10) and better than a miss (0). It is not deep. If you want trench territory, skip the clever dodge everyone else also thought of.',
  },
  {
    q: 'How do I avoid Too Clever answers?',
    a: 'Pause after the first “smart” idea. Ask for a more specific, less famous, or edge-of-the-prompt example that is still valid — then aim for Rare (60), Deep Cut (85), or One in a Krillion (100).',
  },
  {
    q: 'Is Too Clever the same as Too Clever Krillion the game?',
    a: 'No. On Daily Dive scoring, Too Clever is the mid-low 15-pt trap. Too Clever Krillion is a separate playable riddle mode where “Too Clever” is the top rarity label — different product, same phrase.',
  },
] as const;

export default function WhatIsTooCleverInKrillionPage() {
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
        eyebrow="Scoring meaning"
        title="What is Too Clever in Krillion?"
        lead="People search “what is too clever in krillion”, “what does too clever mean in krillion”, and “krillion too clever” for the same thing: the clever-but-common 15-point trap — and how to climb past it."
      >
        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What is Too Clever in Krillion?
          </h2>
          <p className="mt-3">
            On KrillionPro, rarity is curated into tiers. <strong className="text-white">Too Clever</strong>{' '}
            sits at <strong className="text-cyan-300">15 points</strong> (about 150 m of depth) — just above{' '}
            <strong className="text-white">Plankton</strong> (10) and below <strong className="text-white">Schooler</strong>{' '}
            (30).
          </p>
          <p className="mt-3">
            The name is intentional: you found a clever angle, but a whole school of players found the same
            angle. Correct, witty, and still shallow.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What does Too Clever mean in Krillion?
          </h2>
          <p className="mt-3">
            It means your answer was <strong className="text-white">accepted</strong>, just not rare. You skipped
            the first reflex (Plankton) and landed on the second reflex everyone else also typed. That is why
            “krillion too clever” feels frustrating — you were smart, not deep.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What is a Too Clever answer?
          </h2>
          <p className="mt-3">
            Any valid submit that scores in the Too Clever band. Examples of the trap pattern: a famous witty
            dodge, a meme animal, or a well-known brand when the prompt still allows a more obscure valid hit.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Tier ladder (quick)</h2>
          <ul className="mt-4 space-y-2">
            {[
              ['Plankton', '10', 'Crowd favorite'],
              ['Too Clever', '15', 'Clever dodge everyone still typed'],
              ['Schooler', '30', 'Solid, less obvious'],
              ['Rare', '60', 'Genuinely uncommon'],
              ['Deep Cut', '85', 'Niche / hard to reach'],
              ['One in a Krillion', '100', 'Almost nobody else'],
            ].map(([name, pts, note]) => (
              <li
                key={name}
                className={`rounded-xl border px-4 py-3 ${
                  name === 'Too Clever'
                    ? 'border-fuchsia-400/40 bg-fuchsia-500/10'
                    : 'border-white/10 bg-[#07122b]/70'
                }`}
              >
                <span className="font-semibold text-white">{name}</span>
                <span className="ml-2 text-cyan-300">{pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{note}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Tips to dig past Too Clever
          </h2>
          <ol className="mt-3 list-decimal space-y-3 pl-5">
            <li>
              <strong className="text-white">Burn the first two thoughts</strong> — Plankton and Too Clever often
              live there. Spend the rest of the clock on a third valid idea.
            </li>
            <li>
              <strong className="text-white">Get more specific</strong> — smaller places, rarer species, niche
              products, edge cases that still fit the prompt.
            </li>
            <li>
              <strong className="text-white">Change the frame</strong> — another country, another decade, another
              subculture. Same prompt, less crowded answer space.
            </li>
            <li>
              <strong className="text-white">Don’t confuse speed with depth</strong> — twenty seconds of thinking
              beats a three-second clever hit.
            </li>
          </ol>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Play next</h2>
          <p className="mt-3">
            Practice on{' '}
            <Link href="/unlimited-krillion" className="font-semibold text-cyan-300 hover:underline">
              Unlimited Krillion
            </Link>{' '}
            and watch the tier label after each reveal. Today’s shared board is{' '}
            <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
              Daily Dive
            </Link>
            . Want the lateral-thinking game mode instead? Open{' '}
            <Link href="/too-clever-krillion" className="font-semibold text-cyan-300 hover:underline">
              Too Clever Krillion
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/70 px-5 py-4 open:border-cyan-400/30"
              >
                <summary className={`${bodyFont.className} cursor-pointer list-none font-semibold text-white`}>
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
