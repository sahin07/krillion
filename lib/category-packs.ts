export type CategoryKind =
  | 'core'
  | 'places'
  | 'wildlife'
  | 'stem'
  | 'fantasy'
  | 'media'
  | 'food'
  | 'history'
  | 'music'
  | 'sports'
  | 'words'
  | 'party';

export type CategoryPack = {
  id: string;
  title: string;
  href: string;
  blurb: string;
  kind: CategoryKind;
};

export const CATEGORY_KIND_LABELS: Record<CategoryKind, string> = {
  core: 'Core dives',
  places: 'Places & maps',
  wildlife: 'Wildlife',
  stem: 'STEM & medical',
  fantasy: 'Fantasy & cosmic',
  media: 'Fan themes',
  food: 'Food & drink',
  history: 'History',
  music: 'Music',
  sports: 'Sports',
  words: 'Wordplay',
  party: 'Party modes',
};

/** Theme / mode index for /krillion-categories (single source). */
export const CATEGORY_PACKS: CategoryPack[] = [
  {
    id: 'archive',
    title: 'Krillion Archive',
    href: '/krillion-archive',
    blurb: 'Browse Daily Dive dates and themed questions — no answer spoilers.',
    kind: 'core',
  },
  {
    id: 'plain',
    title: 'Plain Game',
    href: '/plain-game',
    blurb: 'Simple classic rare-answer dive — general prompts, minimal chrome.',
    kind: 'core',
  },
  {
    id: 'daily',
    title: 'Daily Dive',
    href: '/daily-challenge',
    blurb: 'One shared daily rare-answer dive for everyone.',
    kind: 'core',
  },
  {
    id: 'variant-daily',
    title: 'Variant Daily Game',
    href: '/variant-daily-game',
    blurb: 'One new question every day — one attempt, rarity points, streaks.',
    kind: 'core',
  },
  {
    id: 'one-in-a-krillion',
    title: 'One in a Krillion',
    href: '/one-in-a-krillion',
    blurb: 'Seven signals. Rare-answer and streak bonuses.',
    kind: 'core',
  },
  {
    id: 'unlimited',
    title: 'Unlimited Krillion',
    href: '/unlimited-krillion',
    blurb: 'Practice charted packs anytime — no daily wait.',
    kind: 'core',
  },
  {
    id: 'reverse',
    title: 'Noillirk / Reverse',
    href: '/reverse-krillion',
    blurb: 'Common correct answers score most.',
    kind: 'core',
  },
  {
    id: 'long-shot',
    title: 'Long Shot Krillion',
    href: '/long-shot-krillion',
    blurb: 'Longer clock. Uncommon correct answers are the long shot.',
    kind: 'core',
  },
  {
    id: 'geography',
    title: 'Geography Krillion',
    href: '/geography-krillion',
    blurb: 'Countries, capitals, rivers, islands, mountains, landmarks.',
    kind: 'places',
  },
  {
    id: 'countries',
    title: 'Countries Krillion',
    href: '/countries-krillion',
    blurb: 'Countries-only — continent, letter, border, island, microstate.',
    kind: 'places',
  },
  {
    id: 'farflung',
    title: 'Farflung',
    href: '/farflung',
    blurb: 'Distant worlds and lost places across seven rounds.',
    kind: 'places',
  },
  {
    id: 'animal',
    title: 'Animal Krillion',
    href: '/krillion-animal',
    blurb: 'Wildlife rare-answer safari. Chase Animal Legend.',
    kind: 'wildlife',
  },
  {
    id: 'zebra',
    title: 'Zebra Krillion',
    href: '/zebra-krillion',
    blurb: 'Zebra species, stripes, savanna habitats, and African wildlife rarity.',
    kind: 'wildlife',
  },
  {
    id: 'great-ape',
    title: 'Great Ape Krillion',
    href: '/great-ape-krillion',
    blurb: 'Gorillas, chimps, orangutans, bonobos — primates only.',
    kind: 'wildlife',
  },
  {
    id: 'science',
    title: 'Science Krillion',
    href: '/science-krillion',
    blurb: 'Physics, biology, chemistry, space — think beyond the textbook.',
    kind: 'stem',
  },
  {
    id: 'medical',
    title: 'Medical Krillion',
    href: '/medical-krillion',
    blurb: 'Anatomy, instruments, pharmacology — recreational vocabulary.',
    kind: 'stem',
  },
  {
    id: 'space',
    title: 'Space Krillion',
    href: '/space-krillion',
    blurb: 'Planets, probes, moons, rockets, galaxies — orbital rare-answer.',
    kind: 'fantasy',
  },
  {
    id: 'movies',
    title: 'Movies Krillion',
    href: '/movies-krillion',
    blurb: 'Directors, landmark films, genres, festivals, and craft terms.',
    kind: 'media',
  },
  {
    id: 'food',
    title: 'Food Krillion',
    href: '/food-krillion',
    blurb: 'Dishes, spices, cuisines, techniques, drinks, and sweets.',
    kind: 'food',
  },
  {
    id: 'curryillion',
    title: 'Curryillion',
    href: '/curryillion',
    blurb: 'Indian-led global curry rarity — spices, regional dishes, Thai & Japanese classics.',
    kind: 'food',
  },
  {
    id: 'asian-food',
    title: 'Asian Food Krillion',
    href: '/asian-food-krillion',
    blurb: 'Directory of Asian food rarity games — East Asian packs and more as they launch.',
    kind: 'food',
  },
  {
    id: 'east-asian-food',
    title: 'East Asian Food Krillion',
    href: '/east-asian-food-krillion',
    blurb: 'Japanese, Korean, Chinese, and Taiwanese food rarity — noodles, dumplings, ferments.',
    kind: 'food',
  },
  {
    id: 'east-asian-food-or-drink',
    title: 'East Asian Food or Drink Krillion',
    href: '/east-asian-food-or-drink-krillion',
    blurb: 'Mixed teas, sodas, desserts, snacks, and classic East Asian bites.',
    kind: 'food',
  },
  {
    id: 'history',
    title: 'History Krillion',
    href: '/history-krillion',
    blurb: 'Empires, battles, figures, civilizations, eras, and sites.',
    kind: 'history',
  },
  {
    id: 'music',
    title: 'Music Krillion',
    href: '/music-krillion',
    blurb: 'Instruments, genres, composers, theory, artists, and music tech.',
    kind: 'music',
  },
  {
    id: 'wonderhop',
    title: 'WonderHop',
    href: '/wonderhop',
    blurb: 'Fantasy rare-answer hops across floating islands.',
    kind: 'fantasy',
  },
  {
    id: 'cosmillion',
    title: 'Cosmillion',
    href: '/cosmillion',
    blurb: 'Space party trivia — rare crew picks score more.',
    kind: 'fantasy',
  },
  {
    id: 'minecraft',
    title: 'Minecraft Krillion',
    href: '/minecraft-krillion-game',
    blurb: 'Minecraft-themed rare-answer trivia. Fan-made.',
    kind: 'media',
  },
  {
    id: 'mineillion',
    title: 'Mineillion',
    href: '/mineillion',
    blurb:
      'Mineillion-branded Minecraft rarity adventure — same pack, Mineillion tiers, 45s. Fan-made; not affiliated with Mojang.',
    kind: 'media',
  },
  {
    id: 'pokemon',
    title: 'Pokémon Krillion',
    href: '/pokemon-krillion',
    blurb: 'Pokémon-themed rare-answer trivia. Fan-made.',
    kind: 'media',
  },
  {
    id: 'stranger-things',
    title: 'Stranger Things Krillion',
    href: '/stranger-things-krillion',
    blurb: 'Upside Down challenge. Fan-made — not affiliated with Netflix.',
    kind: 'media',
  },
  {
    id: 'deltarune',
    title: 'Deltarune Krillion',
    href: '/deltarune-krillion',
    blurb: 'Dark World RPG rarity — characters, locations, items, lore. Fan-made; not affiliated.',
    kind: 'media',
  },
  {
    id: 'marvel',
    title: 'Marvel Krillion',
    href: '/variant-marvel-krillion',
    blurb: 'variant marvel krillion — heroes, villains, powers, teams, multiverse. Fan-made; not affiliated.',
    kind: 'media',
  },
  {
    id: 'sports',
    title: 'Sports Krillion',
    href: '/sports-krillion',
    blurb: 'Sports-themed directory and packs.',
    kind: 'sports',
  },
  {
    id: 'gridiron',
    title: 'Gridiron Krillion',
    href: '/gridiron-krillion',
    blurb: 'American football rare-answer — teams, players, positions, rules, stadiums.',
    kind: 'sports',
  },
  {
    id: 'nfl',
    title: 'NFL Krillion',
    href: '/nfl-krillion',
    blurb: 'NFL-facing landing for the same football rare-answer dive. Fan-made — not affiliated.',
    kind: 'sports',
  },
  {
    id: 'soccer',
    title: 'Soccer Krillion',
    href: '/soccer-krillion',
    blurb: 'Soccer / football rare-answer — clubs, players, positions, tactics, stadiums.',
    kind: 'sports',
  },
  {
    id: 'la-liga',
    title: 'La Liga Krillion',
    href: '/la-liga-krillion',
    blurb: 'La Liga–facing landing for the same soccer rare-answer dive. Fan-made — not affiliated.',
    kind: 'sports',
  },
  {
    id: 'premier-league',
    title: 'Premier League Krillion',
    href: '/premier-league-krillion',
    blurb: 'Original PL-flavoured football rarity — clubs, players, managers, records, history. Fan-made.',
    kind: 'sports',
  },
  {
    id: 'champions-league',
    title: 'Champions League Krillion',
    href: '/champions-league-krillion',
    blurb: 'Original European rarity — winners, finals, legends, managers, formats, history. Fan-made.',
    kind: 'sports',
  },
  {
    id: 'basketball',
    title: 'Basketball Krillion',
    href: '/basketball-krillion',
    blurb: 'Broader basketball rare-answer — WNBA, college, international, beyond NBA.',
    kind: 'sports',
  },
  {
    id: 'ufc',
    title: 'UFC Krillion',
    href: '/ufc-krillion',
    blurb: 'Fan-made MMA rarity — styles, techniques, weight classes. Not affiliated with UFC.',
    kind: 'sports',
  },
  {
    id: 'brawl-stars',
    title: 'Brawl Stars Krillion',
    href: '/brawl-stars-krillion',
    blurb: 'Fan-made brawler rarity — modes, maps, gadgets. Not affiliated with Supercell.',
    kind: 'media',
  },
  {
    id: 'starillion',
    title: 'Starillion',
    href: '/starillion-brawl-stars',
    blurb:
      'Starillion-branded Brawl Stars rarity arena — same pack, Starillion tiers. Fan-made; not affiliated with Supercell.',
    kind: 'media',
  },
  {
    id: 'frat',
    title: 'Frat Krillion',
    href: '/frat-krillion',
    blurb:
      'College culture rarity — Greek letters, campus traditions, student life. Fan-made; not an official fraternity product.',
    kind: 'media',
  },
  {
    id: 'fortnite',
    title: 'Fortnite Krillion',
    href: '/fortnite-krillion',
    blurb: 'Fan-made island rarity — weapons, POIs, modes. Not affiliated with Epic Games.',
    kind: 'media',
  },
  {
    id: 'hunger-games',
    title: 'Hunger Games Krillion',
    href: '/hunger-games-krillion',
    blurb: 'Fan-made arena rarity — districts, roles, symbols. Not affiliated with the franchise.',
    kind: 'media',
  },
  {
    id: 'christmas',
    title: 'Christmas Krillion',
    href: '/christmas-krillion',
    blurb: 'Seasonal holiday rarity — food, carols, traditions, winter customs. Original KrillionPro mode.',
    kind: 'media',
  },
  {
    id: 'baseball',
    title: 'Baseball Krillion',
    href: '/baseball-krillion',
    blurb: 'Diamond rarity — teams, players, positions, rules, stadiums, history. Not affiliated with MLB.',
    kind: 'sports',
  },
  {
    id: 'mlb',
    title: 'MLB Krillion',
    href: '/mlb-krillion',
    blurb: 'MLB-facing landing for the same baseball rare-answer dive. Fan-made — not affiliated.',
    kind: 'sports',
  },
  {
    id: 'unkrillion',
    title: 'Unkrillion',
    href: '/unkrillion',
    blurb: 'Unusual valid answers to unexpected questions — rarity from Ordinary to Unkrillion.',
    kind: 'media',
  },
  {
    id: 'unkrillion-unlimited',
    title: 'Unkrillion Unlimited',
    href: '/unkrillion-unlimited',
    blurb:
      'Endless unusual-answer challenges — Continue until you End Run; personal best in-browser.',
    kind: 'core',
  },
  {
    id: 'too-clever',
    title: 'Too Clever Krillion',
    href: '/too-clever-krillion',
    blurb: 'Riddles and lateral thinking — uncommon valid answers climb from Common Thinker to Too Clever.',
    kind: 'core',
  },
  {
    id: 'bible',
    title: 'Bible Krillion',
    href: '/bible-krillion',
    blurb: 'Bible knowledge rarity — people, places, books, and stories. Common to Bible Legend.',
    kind: 'core',
  },
  {
    id: 'doomscroll',
    title: 'Doomscrolling Krillion',
    href: '/doomscrolling-krillion',
    blurb: 'Internet culture rarity — memes, slang, viral trends, late-night feeds.',
    kind: 'media',
  },
  {
    id: 'wordplay',
    title: 'Wordplay Krillion',
    href: '/wordplay-krillion',
    blurb: 'Rhymes, synonyms, rare words across seven rounds.',
    kind: 'words',
  },
  {
    id: 'puffer-party',
    title: 'Puffer Party',
    href: '/puffer-party-krillion',
    blurb: 'Hex tiles and dropping floors — party action, not Daily Dive.',
    kind: 'party',
  },
];

export const CATEGORY_KIND_ORDER: CategoryKind[] = [
  'core',
  'places',
  'wildlife',
  'stem',
  'fantasy',
  'media',
  'food',
  'history',
  'music',
  'sports',
  'words',
  'party',
];

export function packsByKind(): { kind: CategoryKind; label: string; packs: CategoryPack[] }[] {
  return CATEGORY_KIND_ORDER.map((kind) => ({
    kind,
    label: CATEGORY_KIND_LABELS[kind],
    packs: CATEGORY_PACKS.filter((p) => p.kind === kind),
  })).filter((group) => group.packs.length > 0);
}
