import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AsianFoodHubSeoArticle, {
  ASIAN_FOOD_HUB_FAQ_ITEMS,
} from '@/components/asian-food/AsianFoodHubSeoArticle';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { RELATED_GAMES } from '@/lib/game-pages';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Asian Food Krillion – Play Asian Food Games & Challenges',
  description:
    'Explore Asian Food Krillion games featuring Japanese, Chinese, Korean, Indian, Thai, and other Asian cuisines. Play food rarity challenges and discover unusual answers.',
  keywords: [
    'Asian Food Krillion',
    'Asian Food Game',
    'Asian Food Quiz',
    'Asian Food Challenge',
    'East Asian Food Krillion',
    'Asian Food Trivia',
  ],
  alternates: { canonical: '/asian-food-krillion' },
};

/** Live playable destinations listed on the hub. Add packs here as they ship. */
const LIVE_GAMES = [
  {
    href: '/east-asian-food-krillion',
    title: 'East Asian Food Krillion',
    kicker: 'Regional · Live',
    body: 'Seven rounds of Japanese, Korean, Chinese, and Taiwanese food rarity — noodles, dumplings, street snacks, ferments.',
    cta: 'Play East Asian Food →',
    thumb: '/screenshots/eaf-prompt.webp?v=1',
    thumbAlt: 'East Asian Food Krillion gameplay prompt with timer and answer field',
  },
  {
    href: '/east-asian-food-or-drink-krillion',
    title: 'East Asian Food or Drink Krillion',
    kicker: 'Food + drink · Live',
    body: 'Mixed teas, sodas, desserts, snacks, and classic bites. Uncommon valid answers score more.',
    cta: 'Play Food or Drink →',
    thumb: '/screenshots/eafd-prompt.webp?v=1',
    thumbAlt: 'East Asian Food or Drink Krillion gameplay prompt with timer and answer field',
  },
] as const;

const COMING_SOON_EXPLORE = [
  {
    title: 'Japanese Food Krillion',
    body: 'Sushi, ramen, noodles, Japanese desserts, snacks, and traditional dishes.',
  },
  {
    title: 'Korean Food Krillion',
    body: 'Korean street food, barbecue, traditional dishes, and popular snacks.',
  },
  {
    title: 'Chinese Food Krillion',
    body: 'Chinese regional cuisines, dumplings, noodles, and classic dishes.',
  },
  {
    title: 'Thai Food Krillion',
    body: 'Thai curries, noodle dishes, soups, desserts, and street food.',
  },
  {
    title: 'Vietnamese Food Krillion',
    body: 'Vietnamese noodle soups, sandwiches, rice dishes, and snacks.',
  },
  {
    title: 'Indian Food Krillion',
    body: 'Indian regional dishes, street food, curries, rice dishes, and sweets.',
  },
] as const;

const COMING_SOON_EAST = [
  'Japanese Food Krillion',
  'Chinese Food Krillion',
  'Korean Food Krillion',
  'Taiwanese Food Krillion',
] as const;

const COMING_SOON_SEA = [
  'Thai Food Krillion',
  'Vietnamese Food Krillion',
  'Indonesian Food Krillion',
  'Filipino Food Krillion',
  'Malaysian Food Krillion',
  'Singaporean Food Krillion',
] as const;

const COMING_SOON_SOUTH = [
  'Indian Food Krillion',
  'Pakistani Food Krillion',
  'Bangladeshi Food Krillion',
  'Sri Lankan Food Krillion',
  'Nepalese Food Krillion',
] as const;

function ComingSoonCard({ title, body }: { title: string; body?: string }) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-dashed border-amber-400/30 bg-[#1a1208]/60 p-5 opacity-90">
      <span
        className={`${pixelFont.className} w-fit rounded-md border border-amber-300/30 bg-black/50 px-2 py-1 text-[8px] tracking-wider text-amber-200/80`}
      >
        Coming Soon
      </span>
      <h3 className={`${displayFont.className} mt-3 text-lg font-bold text-white/90`}>{title}</h3>
      {body ? (
        <p className={`${bodyFont.className} mt-2 flex-1 text-sm leading-relaxed text-slate-400`}>
          {body}
        </p>
      ) : null}
    </div>
  );
}

export default function AsianFoodKrillionHubPage() {
  const liveCount: number = LIVE_GAMES.length;

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Asian Food Krillion games on KrillionPro',
    description:
      'Directory of Asian food-themed Krillion rare-answer trivia games, including East Asian Food Krillion.',
    numberOfItems: LIVE_GAMES.length,
    itemListElement: LIVE_GAMES.map((game, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: game.title,
      url: `${SITE_CONFIG.url}${game.href}`,
      description: game.body,
    })),
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ASIAN_FOOD_HUB_FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_CONFIG.url,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Asian Food Krillion',
        item: `${SITE_CONFIG.url}/asian-food-krillion`,
      },
    ],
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />
      <main className="flex-1 bg-[#0c0a08] text-slate-200">
        {/* 01 Hero */}
        <section className="border-b border-amber-400/20">
          <div
            className="relative overflow-hidden"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 80% 60% at 20% 30%, rgba(180,83,9,0.35), transparent), radial-gradient(ellipse 70% 50% at 80% 20%, rgba(220,38,38,0.2), transparent), linear-gradient(160deg, #1a1008 0%, #0c0a08 55%, #141008 100%)',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23fbbf24\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
              }}
              aria-hidden="true"
            />
            <div className="relative mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
              <p
                className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
              >
                KrillionPro · Asian Food directory · {liveCount} live{' '}
                {liveCount === 1 ? 'game' : 'games'}
              </p>
              <h1
                className={`${displayFont.className} mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl`}
              >
                Explore Asian Food Krillion – Play Food Rarity Games
              </h1>
              <p
                className={`${bodyFont.className} mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg`}
              >
                Discover Asian cuisine through a collection of food-themed rarity games. From
                Japanese noodles and Korean street food to Chinese dumplings and broader East Asian
                menus — explore challenges, answer prompts, and find the rarer answers.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#asian-food-games"
                  className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-amber-500 to-orange-800 px-6 py-2.5 text-sm font-bold text-white`}
                >
                  Explore Food Games
                </a>
                <Link
                  href="/daily-challenge"
                  className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-semibold text-slate-200 hover:border-amber-400/50 hover:text-white`}
                >
                  Play Today&apos;s Challenge
                </Link>
              </div>

              <nav aria-label="Related games" className="mt-8">
                <ul className="flex flex-wrap gap-2">
                  {RELATED_GAMES.map((game) => (
                    <li key={game.id}>
                      <Link
                        href={game.href}
                        className={`${pixelFont.className} inline-flex items-center rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[8px] tracking-wide text-slate-300 transition-colors hover:border-amber-400/50 hover:text-white sm:text-[9px]`}
                      >
                        {game.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        {/* 02 Featured */}
        <section
          aria-labelledby="featured-heading"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <h2
            id="featured-heading"
            className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
          >
            Play Asian Food Krillion
          </h2>
          <p className={`${bodyFont.className} mt-2 max-w-2xl text-sm text-slate-400`}>
            Start with the featured East Asian food challenge — seven rounds, uncommon correct
            answers score more.
          </p>
          <Link
            href={LIVE_GAMES[0].href}
            className="group mt-8 flex flex-col overflow-hidden rounded-2xl border border-amber-400/40 bg-[#1a1208] shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-[border-color,transform] hover:-translate-y-0.5 hover:border-amber-300/70 sm:flex-row"
          >
            <span className="relative aspect-[16/10] w-full overflow-hidden border-b border-amber-400/20 bg-black/50 sm:aspect-auto sm:w-2/5 sm:border-b-0 sm:border-r">
              <img
                src={LIVE_GAMES[0].thumb}
                alt={LIVE_GAMES[0].thumbAlt}
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </span>
            <span className="flex flex-1 flex-col justify-center p-6 sm:p-8">
              <span
                className={`${pixelFont.className} text-[8px] uppercase tracking-wider text-amber-300`}
              >
                Featured · Live
              </span>
              <h3 className={`${displayFont.className} mt-2 text-2xl font-bold text-white`}>
                {LIVE_GAMES[0].title}
              </h3>
              <p className={`${bodyFont.className} mt-3 text-sm leading-relaxed text-slate-300`}>
                {LIVE_GAMES[0].body}
              </p>
              <span
                className={`${bodyFont.className} mt-5 inline-flex items-center text-sm font-semibold text-amber-200 group-hover:text-amber-100`}
              >
                {LIVE_GAMES[0].cta}
              </span>
            </span>
          </Link>
        </section>

        {/* 03 Explore */}
        <section
          id="asian-food-games"
          aria-labelledby="explore-heading"
          className="mx-auto w-full max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8"
        >
          <h2
            id="explore-heading"
            className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
          >
            Explore Asian Food Krillion Games
          </h2>
          <p className={`${bodyFont.className} mt-2 max-w-2xl text-sm text-slate-400`}>
            Choose a cuisine challenge. Live games open immediately; Coming Soon cards are not
            linked until their pages ship.
          </p>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {LIVE_GAMES.map((game) => (
              <li key={game.href}>
                <Link
                  href={game.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-amber-400/35 bg-[#1a1208] shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-[border-color,transform,box-shadow] hover:-translate-y-0.5 hover:border-amber-300/70 hover:shadow-[0_16px_48px_rgba(251,146,60,0.18)]"
                >
                  <span className="relative aspect-[16/10] w-full overflow-hidden border-b border-amber-400/20 bg-black/50">
                    <img
                      src={game.thumb}
                      alt={game.thumbAlt}
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span
                      className={`${pixelFont.className} absolute left-3 top-3 rounded-md border border-amber-300/40 bg-black/65 px-2 py-1 text-[8px] tracking-wider text-amber-200`}
                    >
                      {game.kicker}
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <h3 className={`${displayFont.className} text-xl font-bold text-white`}>
                      {game.title}
                    </h3>
                    <p
                      className={`${bodyFont.className} mt-2 flex-1 text-sm leading-relaxed text-slate-300`}
                    >
                      {game.body}
                    </p>
                    <span
                      className={`${bodyFont.className} mt-5 inline-flex items-center text-sm font-semibold text-amber-200 transition-colors group-hover:text-amber-100`}
                    >
                      {game.cta}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
            {COMING_SOON_EXPLORE.map((g) => (
              <li key={g.title}>
                <ComingSoonCard title={g.title} body={g.body} />
              </li>
            ))}
          </ul>
        </section>

        {/* 04 East Asian */}
        <section
          aria-labelledby="east-asian-heading"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="east-asian-heading"
                className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
              >
                Explore East Asian Food Krillion Games
              </h2>
              <p className={`${bodyFont.className} mt-2 max-w-2xl text-sm text-slate-400`}>
                East Asian cuisine spans many dishes, ingredients, and food traditions. Play the live
                regional dive, then watch for dedicated cuisine packs.
              </p>
            </div>
            <Link
              href="/east-asian-food-krillion"
              className={`${bodyFont.className} text-sm font-semibold text-amber-300 hover:underline`}
            >
              View all East Asian games →
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <li>
              <Link
                href="/east-asian-food-krillion"
                className="flex h-full flex-col rounded-2xl border border-amber-400/35 bg-[#1a1208] p-5 transition-colors hover:border-amber-300/60"
              >
                <span
                  className={`${pixelFont.className} text-[8px] tracking-wider text-amber-300`}
                >
                  Live
                </span>
                <h3 className={`${displayFont.className} mt-2 text-lg font-bold text-white`}>
                  East Asian Food
                </h3>
                <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                  Play the regional rarity dive →
                </p>
              </Link>
            </li>
            {COMING_SOON_EAST.map((title) => (
              <li key={title}>
                <ComingSoonCard title={title} />
              </li>
            ))}
          </ul>
        </section>

        {/* 05 Southeast Asian */}
        <section
          aria-labelledby="sea-heading"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <h2
            id="sea-heading"
            className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
          >
            Explore Southeast Asian Food Krillion Games
          </h2>
          <p className={`${bodyFont.className} mt-2 max-w-2xl text-sm text-slate-400`}>
            From aromatic noodle soups to grilled street food and rice dishes — Southeast Asian
            cuisine packs are on the roadmap.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMING_SOON_SEA.map((title) => (
              <li key={title}>
                <ComingSoonCard title={title} />
              </li>
            ))}
          </ul>
        </section>

        {/* 06 South Asian */}
        <section
          aria-labelledby="south-heading"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <h2
            id="south-heading"
            className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
          >
            Explore South Asian Food Krillion Games
          </h2>
          <p className={`${bodyFont.className} mt-2 max-w-2xl text-sm text-slate-400`}>
            Rice dishes, curries, breads, snacks, sweets, and regional specialties — coming as
            dedicated playable pages.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMING_SOON_SOUTH.map((title) => (
              <li key={title}>
                <ComingSoonCard title={title} />
              </li>
            ))}
          </ul>
        </section>

        {/* 07 Food or Drink emphasis */}
        <section
          aria-labelledby="food-drink-heading"
          className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <div className="overflow-hidden rounded-2xl border border-amber-400/40 bg-gradient-to-br from-[#2a1808] via-[#1a1208] to-[#0c0a08] p-6 sm:p-8">
            <h2
              id="food-drink-heading"
              className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
            >
              Play the Asian Food or Drink Krillion Challenge
            </h2>
            <p className={`${bodyFont.className} mt-3 max-w-2xl text-sm leading-relaxed text-slate-300`}>
              Can you name unusual East Asian foods and drinks? This challenge mixes traditional
              dishes, snacks, desserts, teas, and refreshing beverages.
            </p>
            <Link
              href="/east-asian-food-or-drink-krillion"
              className="group mt-6 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <span className="relative aspect-[16/10] w-full max-w-sm overflow-hidden rounded-xl border border-amber-400/30 bg-black/50">
                <img
                  src="/screenshots/eafd-prompt.webp?v=1"
                  alt="East Asian Food or Drink Krillion gameplay prompt"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </span>
              <span className="flex-1">
                <span
                  className={`${pixelFont.className} text-[8px] uppercase tracking-wider text-amber-300`}
                >
                  Featured challenge · Live
                </span>
                <h3 className={`${displayFont.className} mt-2 text-xl font-bold text-white`}>
                  East Asian Food or Drink Krillion
                </h3>
                <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                  Example prompts: East Asian fizzy drink · Japanese tea · Korean drink · East Asian
                  dessert
                </p>
                <span
                  className={`${bodyFont.className} mt-4 inline-flex text-sm font-semibold text-amber-200 group-hover:text-amber-100`}
                >
                  Play Food or Drink →
                </span>
              </span>
            </Link>
          </div>
        </section>

        <AsianFoodHubSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
