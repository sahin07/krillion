import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { packsByKind, CATEGORY_PACKS } from '@/lib/category-packs';
import { RELATED_GAMES } from '@/lib/game-pages';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/krillion-categories';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Krillion Categories – Theme Pack Index | KrillionPro',
  description:
    'Browse Krillion categories on KrillionPro: places, wildlife, STEM, fantasy, fan themes, sports, wordplay, and core dives. Pick a rare-answer pack and play free in the browser.',
  keywords: [
    'Krillion categories',
    'Krillion theme packs',
    'Krillion games list',
    'rare answer trivia categories',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Krillion Categories – Theme Pack Index | KrillionPro',
    description:
      'Index of Krillion theme packs — Geography, Countries, Science, Animal, and more rare-answer modes.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Krillion Categories – Theme Pack Index',
    description: 'Browse every themed rare-answer pack on KrillionPro.',
  },
};

const FAQS = [
  {
    q: 'What are Krillion categories?',
    a: 'Categories group KrillionPro theme packs by subject — places, wildlife, STEM, fantasy, fan themes, sports, wordplay, party modes, and core dives like Daily and Unlimited.',
  },
  {
    q: 'How is this different from the Games hub?',
    a: 'The Games hub lists every playable mode in one flat directory. Categories organizes the same packs by theme so you can jump straight into places, wildlife, STEM, and more.',
  },
  {
    q: 'What is the difference between Daily Dive and themed packs?',
    a: 'Daily Dive is one shared challenge for everyone each day. Themed packs (Geography, Science, Animal, and others) are replayable rare-answer modes focused on a subject.',
  },
  {
    q: 'How does rarity scoring work across categories?',
    a: 'Most modes accept multiple correct answers. Uncommon accepted answers score higher than common ones. Wrong answers never score. Exact timers and tier names vary by pack.',
  },
  {
    q: 'Is every category free to play?',
    a: 'Yes. All listed packs play free in the browser on KrillionPro — no download required.',
  },
  {
    q: 'Where do Geography and Countries fit?',
    a: 'Both live under Places & maps. Geography mixes countries with capitals, rivers, islands, and landmarks. Countries is countries-only.',
  },
] as const;

export default function KrillionCategoriesPage() {
  const groups = packsByKind();

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Krillion Categories on KrillionPro',
    description: 'Theme pack index for rare-answer Krillion games.',
    numberOfItems: CATEGORY_PACKS.length,
    itemListElement: CATEGORY_PACKS.map((pack, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: pack.title,
      url: `${SITE_CONFIG.url}${pack.href}`,
      description: pack.blurb,
    })),
  };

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
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main className="flex-1 bg-[#040816] text-slate-200">
        <section className="border-b border-[#67e8f9]/15">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <p
              className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-cyan-300 sm:text-[9px]`}
            >
              KrillionPro · Categories
            </p>
            <h1
              className={`${displayFont.className} mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl`}
            >
              Krillion Categories
            </h1>
            <p
              className={`${bodyFont.className} mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg`}
            >
              Pick a theme pack by subject — places, wildlife, STEM, fantasy, fan themes, and core
              dives. Same rarity twist: uncommon correct answers score deeper.
            </p>
            <p className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/games"
                className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-cyan-300/50 bg-cyan-500/15 px-5 text-sm font-semibold text-cyan-100 hover:border-cyan-200/70`}
              >
                All games hub
              </Link>
              <Link
                href="/daily-challenge"
                className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-5 text-sm font-semibold text-slate-200 hover:border-cyan-400/40`}
              >
                Play Daily Dive
              </Link>
            </p>

            <nav aria-label="Related games" className="mt-8">
              <ul className="flex flex-wrap gap-2">
                {RELATED_GAMES.map((game) => (
                  <li key={game.id}>
                    <Link
                      href={game.href}
                      className={`${pixelFont.className} inline-flex items-center rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-[8px] tracking-wide text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white sm:text-[9px]`}
                    >
                      {game.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>

        {groups.map((group) => (
          <section
            key={group.kind}
            aria-labelledby={`cat-${group.kind}`}
            className="mx-auto w-full max-w-6xl border-b border-white/5 px-4 py-12 sm:px-6 lg:px-8"
          >
            <h2
              id={`cat-${group.kind}`}
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              {group.label}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.packs.map((pack) => (
                <li key={pack.id}>
                  <Link
                    href={pack.href}
                    className="flex h-full flex-col rounded-2xl border border-[#67e8f9]/25 bg-[#07122b]/85 p-5 transition-colors hover:border-cyan-300/50 hover:bg-[#0a1a3a]"
                  >
                    <h3 className={`${displayFont.className} text-xl font-bold text-white`}>
                      {pack.title}
                    </h3>
                    <p
                      className={`${bodyFont.className} mt-3 flex-1 text-sm leading-relaxed text-slate-300`}
                    >
                      {pack.blurb}
                    </p>
                    <span
                      className={`${bodyFont.className} mt-5 text-sm font-semibold text-cyan-200`}
                    >
                      Play →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <h2 className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}>
            How Krillion categories work
          </h2>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              KrillionPro modes share one idea: many answers can be correct, but rarer accepted
              answers earn more. Categories help you find the pack that matches what you want to
              play — atlas knowledge, wildlife, STEM vocabulary, fantasy, or a fan theme.
            </p>
            <p>
              Daily Dive is the shared once-a-day challenge. Themed packs are replayable subject
              dives. For a flat list of every mode, use the{' '}
              <Link href="/games" className="font-semibold text-cyan-300 hover:underline">
                Games hub
              </Link>
              .
            </p>
            <p>
              Categories are not just labels for SEO. Each group trains a different plankton shelf:
              Places packs punish tourist capitals; Wildlife packs punish zoo posters; STEM packs
              punish chapter titles; Sports packs punish household franchises; Fan themes punish the
              first main character everyone names. Pick the group that matches the knowledge you
              want to stretch.
            </p>
            <p>
              Timers, streak bonuses, and top-tier names can differ by pack (ocean tiers vs Legend
              labels), but the judgment pattern stays the same: curated bank, aliases welcome, wrong
              answers score zero. Browse{' '}
              <Link href="/krillion-archive" className="font-semibold text-cyan-300 hover:underline">
                Krillion Archive
              </Link>{' '}
              for prompt-only strategy pages, or{' '}
              <Link href="/how-to-play-krillion" className="font-semibold text-cyan-300 hover:underline">
                How to play
              </Link>{' '}
              for the shared rules.
            </p>
          </div>

          <h3 className={`${displayFont.className} mt-12 text-xl font-bold text-white`}>
            Frequently asked questions
          </h3>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/85 px-5 py-4 open:border-cyan-400/30"
              >
                <summary
                  className={`${bodyFont.className} cursor-pointer list-none font-semibold text-white`}
                >
                  {item.q}
                </summary>
                <p className={`${bodyFont.className} mt-3 text-sm text-slate-300`}>{item.a}</p>
              </details>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
