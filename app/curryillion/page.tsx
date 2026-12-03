import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/curryillion';

export const metadata: Metadata = {
  title: 'Curryillion – Playful Krillion Spelling | Rare-Answer Games | KrillionPro',
  description:
    'Looking for Curryillion? It is a playful Krillion spelling on KrillionPro — rare-answer trivia where uncommon correct answers score more. Jump into Daily Dive or Food Krillion.',
  keywords: [
    'Curryillion',
    'curryillion game',
    'Krillion spelling',
    'Food Krillion',
    'rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Curryillion – Playful Krillion Spelling | KrillionPro',
    description:
      'Curryillion is a fun brand spelling for Krillion. Play rare-answer games free on KrillionPro.',
  },
};

const FAQS = [
  {
    q: 'What is Curryillion?',
    a: 'Curryillion is a playful spelling of Krillion — food-flavoured brand wordplay, not a separate product. The real games live on KrillionPro as Daily Dive, Unlimited, Food Krillion, and other rare-answer packs.',
  },
  {
    q: 'Is Curryillion a different game from Krillion?',
    a: 'No. Same rare-answer idea: open prompts, curated valid answers, uncommon hits score more. This page catches the Curryillion spelling and sends you to play.',
  },
  {
    q: 'Where should I play if I searched Curryillion?',
    a: 'Start with Daily Dive for the shared daily set, or Food Krillion if you want kitchen-themed rarity. Unlimited Krillion is there for practice anytime.',
  },
  {
    q: 'Are Footbillion and Kegillion related?',
    a: 'Yes — more playful Krillion spellings on KrillionPro (sports- and drink-flavoured). Same site, same rare-answer games.',
  },
] as const;

export default function CurryillionPage() {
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
        title="Curryillion"
        lead="You found a spicy spelling of Krillion. Curryillion is playful brand wordplay on KrillionPro — the games are still rare-answer trivia where uncommon correct answers score more."
        parent={null}
      >
        <section className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-amber-300`}>
            YOU MEAN KRILLION
          </p>
          <p className="mt-2 text-sm sm:text-base">
            <strong className="text-white">Curryillion</strong> is not a separate app. It is a fun
            food-flavoured way people write <strong className="text-white">Krillion</strong> — and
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
              href="/food-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-amber-300/50 bg-black/40 px-6 py-2.5 text-sm font-bold text-amber-100`}
            >
              Food Krillion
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
            More playful spellings
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <Link href="/footbillion" className="font-semibold text-cyan-300 hover:underline">
                Footbillion
              </Link>{' '}
              — sports-flavoured Krillion spelling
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
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-amber-400/30"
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
