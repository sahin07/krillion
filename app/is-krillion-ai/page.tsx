import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/is-krillion-ai';

export const metadata: Metadata = {
  title: 'Is Krillion AI? Honest Answer About Scoring & Answers | KrillionPro',
  description:
    'Is Krillion AI? KrillionPro uses curated answer banks and rarity tiers — not a live chatbot that invents today’s answers. Learn how scoring stays fair.',
  keywords: [
    'is Krillion AI',
    'Krillion AI',
    'Krillion chatbot',
    'how Krillion scoring works',
    'KrillionPro fair play',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Is Krillion AI? Honest Answer | KrillionPro',
    description:
      'Trust FAQ: KrillionPro rarity scoring uses curated banks, not open-ended AI inventing answers mid-dive.',
  },
};

const FAQS = [
  {
    q: 'Is Krillion AI?',
    a: 'KrillionPro is not an AI chatbot game that invents answers while you play. Each prompt ships with a curated answer bank and rarity tiers so scoring stays consistent and fair.',
  },
  {
    q: 'Does an AI judge my answer in real time?',
    a: 'Judging matches your typed answer against the pack’s curated labels and aliases. That is bank matching — not an open generative model inventing new correct answers on the fly.',
  },
  {
    q: 'Can AI tools help me find rare answers?',
    a: 'You can use any outside tool you want, but the shared Daily Dive is built for human play. Publishing or dumping today’s answers spoils the day for everyone — we do not do that on KrillionPro.',
  },
  {
    q: 'Why do some “smart” answers score low?',
    a: 'Rarity is curated. Clever-but-common picks often land in Too Clever. Read the Too Clever guide for how that tier works.',
  },
  {
    q: 'Are themed packs official products of other brands?',
    a: 'Fan-made recreational modes (for example Pokémon, Minecraft, NFL-facing pages) are independent trivia on KrillionPro — not affiliated with those brands unless a page says otherwise.',
  },
  {
    q: 'Where do I learn the rules?',
    a: 'Start with How to play Krillion, then try Daily Dive or Unlimited.',
  },
] as const;

export default function IsKrillionAiPage() {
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
        eyebrow="Trust · FAQ"
        title="Is Krillion AI?"
        lead="Short answer: KrillionPro is a rare-answer game with curated banks — not a live AI that invents today’s correct list while you type."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <section className="rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-300`}>
            DIRECT ANSWER
          </p>
          <p className="mt-2 text-sm sm:text-base">
            <strong className="text-white">Krillion is not “an AI game” in the chatbot sense.</strong>{' '}
            Play is judged against prepared answer keys and rarity tiers so everyone on the same
            Daily Dive faces the same fair bank.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What KrillionPro actually does
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Ships prompts with curated valid answers and aliases.</li>
            <li>Assigns rarity tiers (and points) so uncommon correct hits score more.</li>
            <li>Matches your submit against that bank during play.</li>
            <li>
              Refuses public answer dumps for the shared daily — see{' '}
              <Link href="/guides/answers-today" className="font-semibold text-cyan-300 hover:underline">
                Answers today (hints only)
              </Link>
              .
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What we are not
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Not a free-form AI referee inventing new correct answers mid-round.</li>
            <li>Not a spoiler site that posts today’s Daily Dive keys.</li>
            <li>Not an official product of third-party brands used in fan-theme packs.</li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Why this matters for fair play
          </h2>
          <p className="mt-3">
            Shared dailies only work if the bank is fixed and the rules are readable. Curated rarity
            keeps “correct” and “rare” meaningful — you can learn from the reveal without needing a
            black-box model to explain the score.
          </p>
          <p className="mt-3">
            Want the rules of the game itself? Read{' '}
            <Link href="/how-to-play-krillion" className="font-semibold text-cyan-300 hover:underline">
              How to play Krillion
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
