import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/footbillion';

export const metadata: Metadata = {
  title: 'Footbillion – Playful Krillion Spelling | Sports Rare-Answer | KrillionPro',
  description:
    'Looking for Footbillion? It is a playful sports-flavoured Krillion spelling on KrillionPro — rare-answer trivia where uncommon correct answers score more. Try Gridiron, Soccer, or Sports hub.',
  keywords: [
    'Footbillion',
    'footbillion game',
    'Krillion spelling',
    'Gridiron Krillion',
    'Soccer Krillion',
    'rare answer sports game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Footbillion – Playful Krillion Spelling | KrillionPro',
    description:
      'Footbillion is a fun sports-flavoured brand spelling for Krillion. Play rare-answer games free on KrillionPro.',
  },
};

const FAQS = [
  {
    q: 'What is Footbillion?',
    a: 'Footbillion is a playful spelling of Krillion — sports-flavoured brand wordplay, not a separate product. The real games live on KrillionPro as Daily Dive, Gridiron Krillion, Soccer Krillion, Sports hub, and other rare-answer packs.',
  },
  {
    q: 'Is Footbillion a different game from Krillion?',
    a: 'No. Same rare-answer idea: open prompts, curated valid answers, uncommon hits score more. This page catches the Footbillion spelling and sends you to play.',
  },
  {
    q: 'Where should I play if I searched Footbillion?',
    a: 'Try Gridiron Krillion or Soccer Krillion for football rarity, Sports Krillion for the sports directory, or Daily Dive for the shared daily set.',
  },
  {
    q: 'Are Curryillion and Kegillion related?',
    a: 'Yes — more playful Krillion spellings on KrillionPro (food- and drink-flavoured). Same site, same rare-answer games.',
  },
] as const;

export default function FootbillionPage() {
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
        eyebrow="Brand spelling"
        title="Footbillion"
        lead="You found a sports-flavoured spelling of Krillion. Footbillion is playful brand wordplay on KrillionPro — the games are still rare-answer trivia where uncommon correct answers score more."
        parent={null}
      >
        <section className="rounded-2xl border border-lime-400/35 bg-lime-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-lime-300`}>
            YOU MEAN KRILLION
          </p>
          <p className="mt-2 text-sm sm:text-base">
            <strong className="text-white">Footbillion</strong> is not a separate app. It is a fun
            sports-flavoured way people write <strong className="text-white">Krillion</strong> — and
            this page routes you to the real free browser games.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Play now</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/daily-challenge"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-[#e9d5ff] bg-gradient-to-r from-[#6d28d9] via-[#3730a3] to-[#0e7490] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play Daily Dive
            </Link>
            <Link
              href="/gridiron-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-lime-300/50 bg-black/40 px-6 py-2.5 text-sm font-bold text-lime-100`}
            >
              Gridiron Krillion
            </Link>
            <Link
              href="/soccer-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-emerald-300/50 bg-black/40 px-6 py-2.5 text-sm font-bold text-emerald-100`}
            >
              Soccer Krillion
            </Link>
            <Link
              href="/sports-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100`}
            >
              Sports hub
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            More playful spellings
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <Link href="/curryillion" className="font-semibold text-cyan-300 hover:underline">
                Curryillion
              </Link>{' '}
              — food-flavoured Krillion spelling
            </li>
            <li>
              <Link href="/kegillion" className="font-semibold text-cyan-300 hover:underline">
                Kegillion
              </Link>{' '}
              — drink-flavoured Krillion spelling
            </li>
            <li>
              <Link
                href="/i-am-one-in-a-krillion"
                className="font-semibold text-cyan-300 hover:underline"
              >
                I am one in a krillion
              </Link>{' '}
              — brand catchphrase
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-lime-400/30"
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
