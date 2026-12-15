import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { RELATED_GAMES } from '@/lib/game-pages';
import { SITE_CONFIG } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Krillion Games Hub | Daily, Unlimited & Themed Packs | KrillionPro',
  description:
    'Browse Krillion games on KrillionPro: Daily Krillion, Unlimited Krillion, Minecraft Krillion, themed modes, and leaderboards. Free rare-answer trivia in the browser.',
  keywords: [
    'krillion games',
    'krillion game',
    'krillion type games',
    'daily krillion',
    'unlimited krillion',
    'minecraft krillion',
  ],
  alternates: {
    canonical: '/games',
  },
};

const HUB_CARDS = [
  {
    href: '/krillion-categories',
    title: 'Krillion Categories',
    kicker: 'Theme pack index',
    body: 'Browse packs by subject — places, wildlife, STEM, fantasy, fan themes, and core dives.',
  },
  {
    href: '/daily-challenge',
    title: 'Daily Krillion',
    kicker: 'Shared dive',
    body: 'Eight prompts. Twenty seconds each. One shared Daily Dive for everyone — rare answers sink deeper.',
  },
  {
    href: '/krillion-archive',
    title: 'Krillion Archive',
    kicker: 'Questions & daily dates',
    body: 'Browse Daily Dive dates and themed questions. Anti-spoiler — no answer dumps; play to discover rarity.',
  },
  {
    href: '/plain-game',
    title: 'Plain Game',
    kicker: 'Simple classic dive',
    body: 'Seven general prompts, 30 seconds each — uncommon correct answers score more. Minimal chrome on purpose.',
  },
  {
    href: '/doomscrolling-krillion',
    title: 'Doomscrolling Krillion',
    kicker: 'Internet culture',
    body: 'Seven meme, slang, and viral-culture rounds — uncommon valid answers score more. Neon feed aesthetic.',
  },
  {
    href: '/unkrillion',
    title: 'Unkrillion',
    kicker: 'Unusual answers',
    body: 'Seven unexpected questions — type unusual but valid answers. Ordinary to Unkrillion rarity tiers.',
  },
  {
    href: '/unkrillion-unlimited',
    title: 'Unkrillion Unlimited',
    kicker: 'Endless rarity',
    body: 'Keep going past seven — shuffled unusual questions, Continue or End Run, personal best in-browser.',
  },
  {
    href: '/too-clever-krillion',
    title: 'Too Clever Krillion',
    kicker: 'Lateral thinking',
    body: 'Seven riddle rounds — think sideways. Common Thinker to Too Clever rarity tiers with streak bonuses.',
  },
  {
    href: '/bible-krillion',
    title: 'Bible Krillion',
    kicker: 'Scripture rarity',
    body: 'Seven Bible knowledge rounds — uncommon valid people, places, and books score more.',
  },
  {
    href: '/ufc-krillion',
    title: 'UFC Krillion',
    kicker: 'MMA rarity',
    body: 'Fan-made MMA rare-answer challenge — styles, techniques, weight classes. Not affiliated with UFC.',
  },
  {
    href: '/brawl-stars-krillion',
    title: 'Brawl Stars Krillion',
    kicker: 'Brawler rarity',
    body: 'Fan-made Brawl Stars rare-answer challenge — brawlers, modes, maps. Not affiliated with Supercell.',
  },
  {
    href: '/starillion-brawl-stars',
    title: 'Starillion',
    kicker: 'Starillion arena',
    body: 'Starillion-branded Brawl Stars rarity challenge — same pack, Starillion tiers. Fan-made; not affiliated with Supercell.',
  },
  {
    href: '/frat-krillion',
    title: 'Frat Krillion',
    kicker: 'Campus culture',
    body: 'College culture rarity — Greek letters, traditions, student life. Fan-made; not an official fraternity product.',
  },
  {
    href: '/fortnite-krillion',
    title: 'Fortnite Krillion',
    kicker: 'Island rarity',
    body: 'Fan-made Fortnite rare-answer challenge — weapons, POIs, modes. Not affiliated with Epic Games.',
  },
  {
    href: '/hunger-games-krillion',
    title: 'Hunger Games Krillion',
    kicker: 'Arena rarity',
    body: 'Fan-made Hunger Games rare-answer challenge — districts, roles, arenas. Not affiliated with the franchise.',
  },
  {
    href: '/christmas-krillion',
    title: 'Christmas Krillion',
    kicker: 'Holiday rarity',
    body: 'Seasonal rare-answer dive — food, carols, traditions, winter customs. Original KrillionPro mode.',
  },
  {
    href: '/baseball-krillion',
    title: 'Baseball Krillion',
    kicker: 'Diamond rarity',
    body: 'Baseball rare-answer challenge — teams, players, positions, rules, stadiums. Not affiliated with MLB.',
  },
  {
    href: '/mlb-krillion',
    title: 'MLB Krillion',
    kicker: 'MLB-facing baseball',
    body: 'Fan-made MLB-style rare-answer dive (same pack as Baseball). Not affiliated with MLB.',
  },
  {
    href: '/one-in-a-krillion',
    title: 'One in a Krillion',
    kicker: 'Rare hunt',
    body: 'Seven signals, 25 seconds each. Rare-answer and streak bonuses, then a final rarity rank.',
  },
  {
    href: '/unlimited-krillion',
    title: 'Unlimited Krillion',
    kicker: 'Free endless practice',
    body: 'Krillion unlimited free — endless / infinite practice. Six prompts per dive, no account, no daily wait.',
  },
  {
    href: '/reverse-krillion',
    title: 'Noillirk / Reverse Krillion',
    kicker: 'Common wins',
    body: 'Krillion backwards: common correct answers score most. Think like everybody and rise.',
  },
  {
    href: '/pokemon-krillion',
    title: 'Pokémon Krillion',
    kicker: 'Themed pack',
    body: 'Pokémon-themed rare-answer trivia. Fan-made — not affiliated with Nintendo or The Pokémon Company.',
  },
  {
    href: '/sports-krillion',
    title: 'Sports Krillion',
    kicker: 'Sports directory',
    body: 'Listing of sports-themed Krillion games — NBA Krillion, Long Shot Krillion, and more as they launch.',
  },
  {
    href: '/long-shot-krillion',
    title: 'Long Shot Krillion',
    kicker: 'Longer clock',
    body: 'Seven prompts, 35 seconds each. Uncommon correct answers are the long shot — they score more.',
  },
  {
    href: '/puffer-party-krillion',
    title: 'Puffer Party Krillion',
    kicker: 'Don’t Fall party',
    body: 'Jump hex tiles, survive dropping floors, three rounds. Party action — not Daily Dive trivia.',
  },
  {
    href: '/cosmillion',
    title: 'Cosmillion Moonshot',
    kicker: 'Space party trivia',
    body: 'Multi-fit space prompts. Rare correct picks among the crew score more than popular ones.',
  },
  {
    href: '/minecraft-krillion-game',
    title: 'Minecraft Krillion',
    kicker: 'Themed pack',
    body: 'Minecraft-themed rare-answer trivia. Same rarity twist — fan-made, not affiliated with Mojang.',
  },
  {
    href: '/mineillion',
    title: 'Mineillion',
    kicker: 'Mineillion adventure',
    body: 'Mineillion-branded Minecraft rarity challenge — 7×45s, Mineillion tiers. Fan-made; not affiliated with Mojang.',
  },
  {
    href: '/stranger-things-krillion',
    title: 'Stranger Things Krillion',
    kicker: 'Upside Down challenge',
    body: 'Seven mysterious rounds, rarity meter, survival ranks. Fan-made — not affiliated with Netflix.',
  },
  {
    href: '/deltarune-krillion',
    title: 'Deltarune Krillion',
    kicker: 'Dark World RPG rarity',
    body: 'Seven RPG rounds — characters, Dark Worlds, items, enemies, mysteries. Unofficial fan-made.',
  },
  {
    href: '/variant-marvel-krillion',
    title: 'Marvel Krillion',
    kicker: 'variant marvel krillion',
    body: 'Seven superhero rounds — heroes, villains, powers, teams, multiverse. Unofficial fan-made.',
  },
  {
    href: '/variant-daily-game',
    title: 'Variant Daily Game',
    kicker: 'One question daily',
    body: 'Fresh daily rarity challenge — one attempt, UTC reset, streaks, and shareable results.',
  },
  {
    href: '/farflung',
    title: 'Farflung',
    kicker: 'Cosmic exploration',
    body: 'Seven rare-answer rounds among distant worlds and lost places. Chase the Farflung Legend rank.',
  },
  {
    href: '/krillion-animal',
    title: 'Animal Krillion',
    kicker: 'Wildlife safari',
    body: 'Think beyond the animal kingdom — seven rare-answer wildlife rounds. Chase the Animal Legend rank.',
  },
  {
    href: '/zebra-krillion',
    title: 'Zebra Krillion',
    kicker: 'Stripe rarity',
    body: 'Zebra species, stripes, habitats, and African wildlife — uncommon answers score more. Chase Zebra Legend.',
  },
  {
    href: '/wordplay-krillion',
    title: 'Wordplay Krillion',
    kicker: 'Rare words',
    body: 'Think smart, find rare words — rhymes, synonyms, puzzles across seven rounds. Chase Wordplay Legend.',
  },
  {
    href: '/science-krillion',
    title: 'Science Krillion',
    kicker: 'STEM discoveries',
    body: 'Think beyond the textbook — physics, biology, chemistry, space. Chase Scientific Legend.',
  },
  {
    href: '/medical-krillion',
    title: 'Medical Krillion',
    kicker: 'Clinical vocabulary',
    body: 'Anatomy, instruments, pharmacology — uncommon correct answers score more. Chase Medical Legend.',
  },
  {
    href: '/great-ape-krillion',
    title: 'Great Ape Krillion',
    kicker: 'Primates only',
    body: 'Gorillas, chimps, orangutans, bonobos — rarer valid species score more. Chase Ape Legend.',
  },
  {
    href: '/wonderhop',
    title: 'WonderHop',
    kicker: 'Magical rarity',
    body: 'Hop into the unknown — fantasy rare-answer rounds. Chase WonderHop Legend.',
  },
  {
    href: '/geography-krillion',
    title: 'Geography Krillion',
    kicker: 'Places & maps',
    body: 'Countries, capitals, rivers, islands — uncommon places score more. Chase Geography Legend.',
  },
  {
    href: '/countries-krillion',
    title: 'Countries Krillion',
    kicker: 'Nations only',
    body: 'Continent, letter, border, island, microstate — uncommon countries score more. Chase Countries Legend.',
  },
  {
    href: '/space-krillion',
    title: 'Space Krillion',
    kicker: 'Orbital rarity',
    body: 'Planets, probes, moons, rockets, galaxies — uncommon signals score more. Chase Space Legend.',
  },
  {
    href: '/movies-krillion',
    title: 'Movies Krillion',
    kicker: 'Cinema rarity',
    body: 'Directors, films, genres, craft — uncommon cuts score more. Chase Movies Legend.',
  },
  {
    href: '/asian-food-krillion',
    title: 'Asian Food Krillion',
    kicker: 'Food directory',
    body: 'Browse Asian food rarity games — East Asian Food, Food or Drink, and more as they launch.',
  },
  {
    href: '/east-asian-food-krillion',
    title: 'East Asian Food Krillion',
    kicker: 'Regional food',
    body: 'Japanese, Korean, Chinese, Taiwanese food rarity — seven rounds, uncommon plates score more.',
  },
  {
    href: '/east-asian-food-or-drink-krillion',
    title: 'East Asian Food or Drink Krillion',
    kicker: 'Food + drink',
    body: 'Teas, sodas, desserts, snacks — mixed East Asian food-or-drink rarity dive.',
  },
  {
    href: '/food-krillion',
    title: 'Food Krillion',
    kicker: 'Kitchen rarity',
    body: 'Dishes, spices, cuisines, techniques — uncommon flavors score more. Chase Food Legend.',
  },
  {
    href: '/curryillion',
    title: 'Curryillion',
    kicker: 'Curry rarity',
    body: 'Indian, Thai, Japanese, and global curry challenge — spices, regional dishes, uncommon answers score more.',
  },
  {
    href: '/history-krillion',
    title: 'History Krillion',
    kicker: 'Chronicle rarity',
    body: 'Empires, battles, figures, eras — uncommon records score more. Chase History Legend.',
  },
  {
    href: '/music-krillion',
    title: 'Music Krillion',
    kicker: 'Conservatory rarity',
    body: 'Instruments, genres, composers, theory — uncommon notes score more. Chase Music Legend.',
  },
  {
    href: '/gridiron-krillion',
    title: 'Gridiron Krillion',
    kicker: 'Stadium rarity',
    body: 'American football teams, players, positions, rules — uncommon plays score more. Chase Gridiron Legend.',
  },
  {
    href: '/nfl-krillion',
    title: 'NFL Krillion',
    kicker: 'NFL-facing football',
    body: 'Fan-made NFL-style rare-answer dive (same pack as Gridiron). Not affiliated with the NFL.',
  },
  {
    href: '/soccer-krillion',
    title: 'Soccer Krillion',
    kicker: 'Pitch rarity',
    body: 'Soccer clubs, players, positions, tactics — uncommon kicks score more. Chase Soccer Legend.',
  },
  {
    href: '/la-liga-krillion',
    title: 'La Liga Krillion',
    kicker: 'La Liga–facing football',
    body: 'Fan-made La Liga–style rare-answer dive (same pack as Soccer). Not affiliated with LaLiga.',
  },
  {
    href: '/premier-league-krillion',
    title: 'Premier League Krillion',
    kicker: 'Football rarity',
    body: 'Seven-round football rarity challenge — clubs, players, stadiums, managers, records, PL history. Fan-made.',
  },
  {
    href: '/champions-league-krillion',
    title: 'Champions League Krillion',
    kicker: 'European rarity',
    body: 'Seven-round European football rarity — winners, finals, legends, managers, formats, UCL history. Fan-made.',
  },
  {
    href: '/basketball-krillion',
    title: 'Basketball Krillion',
    kicker: 'Court rarity',
    body: 'WNBA, college, international basketball — uncommon shots score more. Beyond NBA-only.',
  },
  {
    href: '/leaderboards',
    title: 'Leaderboards',
    kicker: 'Compare depth',
    body: 'Track scores and depth across dives as boards expand.',
  },
] as const;

export default function GamesPage() {
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Krillion Games on KrillionPro',
    description: SITE_CONFIG.description,
    numberOfItems: HUB_CARDS.length,
    itemListElement: HUB_CARDS.map((card, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: card.title,
      url: `${SITE_CONFIG.url}${card.href}`,
      description: card.body,
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />
      <Header />
      <main className="flex-1 bg-[#040816] text-slate-200">
        <section className="border-b border-[#67e8f9]/15">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
            <p className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-cyan-300 sm:text-[9px]`}>
              KrillionPro · Krillion Games
            </p>
            <h1
              className={`${displayFont.className} mt-3 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl`}
            >
              Krillion Games Hub
            </h1>
            <p className={`${bodyFont.className} mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg`}>
              Browse Krillion games in one hub — Daily Krillion, Unlimited Krillion, themed packs, and
              leaderboards. Prefer browsing by subject? Open{' '}
              <Link href="/krillion-categories" className="font-semibold text-cyan-300 hover:underline">
                Krillion Categories
              </Link>
              . Same rarity twist: uncommon correct answers sink deeper.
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

        <section aria-labelledby="hub-modes-heading" className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h2
            id="hub-modes-heading"
            className={`${displayFont.className} text-2xl font-bold text-white sm:text-3xl`}
          >
            Play a Krillion game
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HUB_CARDS.map((card) => (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="flex h-full flex-col rounded-2xl border border-[#67e8f9]/25 bg-[#07122b]/85 p-5 transition-colors hover:border-cyan-300/50 hover:bg-[#0a1a3a]"
                >
                  <p className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-300`}>
                    {card.kicker}
                  </p>
                  <h3 className={`${displayFont.className} mt-2 text-xl font-bold text-white`}>
                    {card.title}
                  </h3>
                  <p className={`${bodyFont.className} mt-3 flex-1 text-sm leading-relaxed text-slate-300`}>
                    {card.body}
                  </p>
                  <span className={`${bodyFont.className} mt-5 text-sm font-semibold text-cyan-200`}>
                    Play →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
