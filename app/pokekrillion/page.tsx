import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/pokekrillion';

export const metadata: Metadata = {
  title: 'Pokekrillion – Pokémon × Rare-Answer Nickname | KrillionPro',
  description:
    'Pokekrillion is the nickname mash for Pokémon-themed rare-answer play on KrillionPro. What the search means, how rarity scoring works, and where to play Pokémon Krillion — fan-made, not affiliated with Nintendo or The Pokémon Company.',
  keywords: [
    'pokekrillion',
    'poke krillion',
    'pokékrillion',
    'pokemon krillion',
    'pokémon krillion',
    'krillion pokemon',
    'pokemon rare answers',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Pokekrillion – Pokémon rare-answer nickname',
    description:
      'Pokekrillion points to Pokémon Krillion on KrillionPro: typed answers, rarity scoring, fan-made — not official Pokémon.',
  },
};

const FAQS = [
  {
    q: 'What is Pokekrillion?',
    a: 'Pokekrillion is a mash of Pokémon and Krillion. On KrillionPro it is a nickname for Pokémon Krillion — the playable rare-answer mode with Pokémon-themed prompts.',
  },
  {
    q: 'Is Pokekrillion different from Pokémon Krillion?',
    a: 'No. Same site, same rules. This page explains the nickname and sends you to the real mode at /pokemon-krillion.',
  },
  {
    q: 'Is this official Pokémon?',
    a: 'No. Fan-made trivia on KrillionPro. Not affiliated with Nintendo, Game Freak, Creatures, or The Pokémon Company. No official logos or character art as branding.',
  },
  {
    q: 'How does Pokekrillion scoring work?',
    a: 'Valid answers score by rarity. Starter-dex defaults are often accepted but low. Quieter, still-correct Pokémon knowledge digs deeper. Wrong answers score zero for that prompt.',
  },
  {
    q: 'I searched Pokekrillion. Where do I play?',
    a: 'Open Pokémon Krillion. Warm up on Unlimited or Daily Dive if you want the same rarity habit without the Poké theme.',
  },
] as const;

export default function PokekrillionPage() {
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
        eyebrow="Pokémon nickname"
        title="Pokekrillion"
        lead="Pokekrillion is what happens when Pokémon fans and Krillion fans share a search box. On KrillionPro that nickname points at one real mode: Pokémon Krillion — typed answers where uncommon valid picks score more."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <p className={`${bodyFont.className} text-base leading-relaxed text-slate-300`}>
          If you landed here from a mash-up spelling, you’re not looking for a licensed spin-off.
          You’re looking for rarity trivia with a Poké flavor: <em>Pikachu</em> might be right and
          still mid-tier, while a quieter species, type interaction, or region detail actually moves
          the meter.
        </p>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Why “Pokekrillion” shows up in search
          </h2>
          <p className="mt-3">
            Brand mashes travel faster than official titles. Pokekrillion, poke krillion, and similar
            spellings usually mean “Pokémon prompts + Krillion-style rare-answer scoring.” This page
            owns that intent with a clear explanation; the playable bank stays on{' '}
            <Link href="/pokemon-krillion" className="font-semibold text-cyan-300 hover:underline">
              /pokemon-krillion
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            The trap: starter-dex defaults
          </h2>
          <p className="mt-3">
            Pokémon prompts yank you toward the first creature, type, or city every fan names.
            That answer is often valid. It just doesn’t sink you. Pokekrillion play is the habit of
            asking, “What’s still true that fewer trainers type first?”
          </p>
          <ul className="mt-4 space-y-3">
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-amber-200">Species</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Mascot / starter energy = crowded. Less-spammed evolution line or regional form = often
                deeper when the bank knows it.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-amber-200">Types & battles</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Famous type matchup = safe. Quieter interaction, status, or ability name = sometimes
                the better hit.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-amber-200">Regions & lore</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Poster region or gym = plankton water. Edge locale, item, or system detail = deep cut
                territory.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What actually scores
          </h2>
          <p className="mt-3">
            Pokémon Krillion uses a curated bank, not a chatbot inventing grades. Wrong is zero.
            Right-but-common is low. Right-and-unusual climbs. Same rarity craft as Daily Dive;
            different theme pack. Fan-made only — recreational trivia, not an official product.
          </p>
        </section>

        <section className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-amber-300`}>
            PLAY THE REAL MODE
          </p>
          <p className="mt-2 text-sm sm:text-base">
            Pokekrillion isn’t a second product. Hit{' '}
            <Link href="/pokemon-krillion" className="font-semibold text-white hover:underline">
              Pokémon Krillion
            </Link>{' '}
            for seven rounds. Warm up on{' '}
            <Link href="/unlimited-krillion" className="font-semibold text-cyan-300 hover:underline">
              Unlimited
            </Link>{' '}
            or the{' '}
            <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
              Daily Dive
            </Link>
            , or try{' '}
            <Link href="/mineillion" className="font-semibold text-cyan-300 hover:underline">
              Mineillion
            </Link>{' '}
            → Minecraft Krillion for another themed bank.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/pokemon-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-amber-200/60 bg-gradient-to-r from-[#b45309] via-[#dc2626] to-[#7c3aed] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Open Pokémon Krillion
            </Link>
            <Link
              href="/krillion-variants"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100`}
            >
              All variants
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Quick FAQ</h2>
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

        <p className={`${bodyFont.className} text-sm text-slate-500`}>
          Fan-made. Not affiliated with Nintendo, Game Freak, Creatures Inc., or The Pokémon Company.
          Pokémon and related marks are trademarks of their respective owners.
        </p>
      </GuideShell>
    </>
  );
}
