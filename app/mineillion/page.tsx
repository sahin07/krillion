import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/mineillion';

export const metadata: Metadata = {
  title: 'Mineillion – Minecraft × Rare-Answer Nickname | KrillionPro',
  description:
    'Mineillion (also searched as mineillion krillion or minellion) is the nickname for Minecraft-themed rare-answer play on KrillionPro. What it means, how rarity scoring works, and where to play Minecraft Krillion — fan-made, not affiliated with Mojang or Microsoft.',
  keywords: [
    'mineillion',
    'mineillion krillion',
    'minellion',
    'minellion krillion',
    'minecraft krillion',
    'krillion minecraft',
    'minecraft rare answers',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Mineillion – Minecraft rare-answer nickname',
    description:
      'Mineillion points to Minecraft Krillion on KrillionPro: typed answers, rarity scoring, fan-made — not official Minecraft.',
  },
};

const FAQS = [
  {
    q: 'What is Mineillion?',
    a: 'Mineillion is a community-style mash of “Minecraft” and “Krillion.” On KrillionPro it is a nickname for Minecraft Krillion — the playable rare-answer mode with Minecraft-themed prompts.',
  },
  {
    q: 'Is Mineillion a separate game from Minecraft Krillion?',
    a: 'No. Same site, same rules. Mineillion / minellion searches land here so we can explain the nickname and send you to the real mode at /minecraft-krillion-game.',
  },
  {
    q: 'Is this official Minecraft?',
    a: 'No. Fan-made trivia on KrillionPro. Not affiliated with Mojang, Microsoft, or Minecraft. No official logos or assets as branding.',
  },
  {
    q: 'How does Mineillion scoring work?',
    a: 'Valid answers score by rarity. Famous default picks are often accepted but low. Quieter, still-correct Minecraft knowledge digs deeper. Wrong answers score zero for that prompt.',
  },
  {
    q: 'I typed mineillion / minellion. Where do I play?',
    a: 'Open Minecraft Krillion. Warm up on Unlimited or Daily Dive if you want the same rarity habit without the blocky theme.',
  },
] as const;

export default function MineillionPage() {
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
        eyebrow="Minecraft nickname"
        title="Mineillion"
        lead="Someone smashed Minecraft and Krillion into one word. Mineillion (and the typo minellion) is how a lot of people search for blocky rare-answer trivia. On KrillionPro that nickname points at one real mode: Minecraft Krillion."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <p className={`${bodyFont.className} text-base leading-relaxed text-slate-300`}>
          If you landed here from Trends or a half-remembered brand mash, you’re not looking for a
          second Minecraft launch. You’re looking for the version of trivia where <em>diamond</em>{' '}
          might be right and still mid-tier, while a quieter biome, mob, or crafting path actually
          moves the meter.
        </p>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Why “Mineillion” shows up in search
          </h2>
          <p className="mt-3">
            Krillion-style games spawn nickname spellings the way Wordle spawned clones. Mineillion,
            mineillion krillion, and minellion are shorthand for “Minecraft prompts + rare-answer
            scoring.” We keep this page so those queries get a clear answer instead of a dead end —
            and so the playable bank stays on its own stable URL.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            The trap: wiki-default answers
          </h2>
          <p className="mt-3">
            Minecraft prompts pull you toward the first block, tool, or mob every tutorial mentions.
            That answer is often valid. It just doesn’t sink you. Mineillion play is the habit of
            asking, “What’s still true that fewer divers type in the first two seconds?”
          </p>
          <ul className="mt-4 space-y-3">
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-emerald-200">Blocks & materials</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Famous ore = safe. Neighboring material, variant, or less-photographed block = often
                deeper.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-emerald-200">Mobs & biomes</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Poster-child creature or biome = crowded water. Quieter cousin or edge biome = better
                depth when the bank knows it.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-emerald-200">Crafting & systems</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Tutorial recipe = plankton. Less-spammed mechanic, dimension detail, or redstone-adjacent
                noun = sometimes the deep cut.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What actually scores
          </h2>
          <p className="mt-3">
            Minecraft Krillion uses a curated bank, not a chatbot inventing grades. Wrong is zero.
            Right-but-common is low. Right-and-unusual climbs. The clock is tight — you still have to
            commit. Same rarity craft as Daily Dive; different theme pack.
          </p>
        </section>

        <section className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-emerald-300`}>
            PLAY THE REAL MODE
          </p>
          <p className="mt-2 text-sm sm:text-base">
            Mineillion isn’t a second product. Hit{' '}
            <Link
              href="/minecraft-krillion-game"
              className="font-semibold text-white hover:underline"
            >
              Minecraft Krillion
            </Link>{' '}
            for seven rounds. Warm up on{' '}
            <Link href="/unlimited-krillion" className="font-semibold text-cyan-300 hover:underline">
              Unlimited
            </Link>{' '}
            or the{' '}
            <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
              Daily Dive
            </Link>{' '}
            if you want the same rarity habit without the cube theme.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/minecraft-krillion-game"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-emerald-200/60 bg-gradient-to-r from-[#166534] via-[#0f766e] to-[#1e3a8a] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Open Minecraft Krillion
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
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-emerald-400/30"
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
          Fan-made. Not affiliated with Mojang Studios, Microsoft, or Minecraft. Minecraft is a
          trademark of its respective owners.
        </p>
      </GuideShell>
    </>
  );
}
