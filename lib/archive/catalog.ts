import animal1 from '@/data/dives/animal-1.json';
import basketball1 from '@/data/dives/basketball-1.json';
import classic1 from '@/data/dives/classic-1.json';
import classic2 from '@/data/dives/classic-2.json';
import classic3 from '@/data/dives/classic-3.json';
import classic4 from '@/data/dives/classic-4.json';
import classic5 from '@/data/dives/classic-5.json';
import countries1 from '@/data/dives/countries-1.json';
import farflung1 from '@/data/dives/farflung-1.json';
import food1 from '@/data/dives/food-1.json';
import eastAsianFood1 from '@/data/dives/east-asian-food-1.json';
import eastAsianFoodOrDrink1 from '@/data/dives/east-asian-food-or-drink-1.json';
import geography1 from '@/data/dives/geography-1.json';
import greatApe1 from '@/data/dives/great-ape-1.json';
import gridiron1 from '@/data/dives/gridiron-1.json';
import history1 from '@/data/dives/history-1.json';
import medical1 from '@/data/dives/medical-1.json';
import minecraftUnlimited1 from '@/data/dives/minecraft-unlimited-1.json';
import movies1 from '@/data/dives/movies-1.json';
import music1 from '@/data/dives/music-1.json';
import oik1 from '@/data/dives/oik-1.json';
import pokemonUnlimited1 from '@/data/dives/pokemon-unlimited-1.json';
import science1 from '@/data/dives/science-1.json';
import soccer1 from '@/data/dives/soccer-1.json';
import space1 from '@/data/dives/space-1.json';
import sportsUnlimited1 from '@/data/dives/sports-unlimited-1.json';
import strangerThings1 from '@/data/dives/stranger-things-1.json';
import wonderhop1 from '@/data/dives/wonderhop-1.json';
import wordplay1 from '@/data/dives/wordplay-1.json';
import longShotUnlimited1 from '@/data/dives/long-shot-unlimited-1.json';

/** Hub category chips (SEO brief). */
export type ArchiveCategoryId =
  | 'animals'
  | 'sports'
  | 'science'
  | 'geography'
  | 'entertainment'
  | 'general';

export const ARCHIVE_CATEGORIES: {
  id: ArchiveCategoryId;
  title: string;
  blurb: string;
  href: string;
}[] = [
  {
    id: 'animals',
    title: 'Animals',
    blurb: 'Animal-related questions and wildlife modes.',
    href: '/krillion-animal',
  },
  {
    id: 'sports',
    title: 'Sports',
    blurb: 'Football, basketball, soccer, and other sports packs.',
    href: '/sports-krillion',
  },
  {
    id: 'science',
    title: 'Science',
    blurb: 'Scientific questions, medical vocabulary, and space.',
    href: '/science-krillion',
  },
  {
    id: 'geography',
    title: 'Geography',
    blurb: 'Countries, cities, landmarks, and distant places.',
    href: '/geography-krillion',
  },
  {
    id: 'entertainment',
    title: 'Entertainment',
    blurb: 'Movies, music, and popular-culture themes.',
    href: '/movies-krillion',
  },
  {
    id: 'general',
    title: 'General Knowledge',
    blurb: 'Mixed-topic questions across core rare-answer packs.',
    href: '/unlimited-krillion',
  },
];

export type ArchiveSource = {
  packId: string;
  packTitle: string;
  playHref: string;
  category: ArchiveCategoryId;
  /** Sort proxy — higher = more recently curated / shipped */
  recency: number;
};

/**
 * Prompt-only catalog entry — never includes answers, tiers, or points.
 * Rotating daily packs are excluded (anti-spoiler).
 */
export type ArchiveQuestion = {
  slug: string;
  promptId: string;
  prompt: string;
  category: ArchiveCategoryId;
  categoryLabel: string;
  packId: string;
  packTitle: string;
  playHref: string;
  recency: number;
  answerCountKnown: false;
};

const SOURCES: ArchiveSource[] = [
  { packId: 'animal-1', packTitle: 'Animal Krillion', playHref: '/krillion-animal', category: 'animals', recency: 40 },
  { packId: 'great-ape-1', packTitle: 'Great Ape Krillion', playHref: '/great-ape-krillion', category: 'animals', recency: 38 },
  { packId: 'sports-unlimited-1', packTitle: 'NBA / Sports Krillion', playHref: '/nba-krillion', category: 'sports', recency: 50 },
  { packId: 'long-shot-unlimited-1', packTitle: 'Long Shot Krillion', playHref: '/long-shot-krillion', category: 'sports', recency: 48 },
  { packId: 'gridiron-1', packTitle: 'Gridiron Krillion', playHref: '/gridiron-krillion', category: 'sports', recency: 70 },
  { packId: 'soccer-1', packTitle: 'Soccer Krillion', playHref: '/soccer-krillion', category: 'sports', recency: 72 },
  { packId: 'basketball-1', packTitle: 'Basketball Krillion', playHref: '/basketball-krillion', category: 'sports', recency: 74 },
  { packId: 'science-1', packTitle: 'Science Krillion', playHref: '/science-krillion', category: 'science', recency: 45 },
  { packId: 'medical-1', packTitle: 'Medical Krillion', playHref: '/medical-krillion', category: 'science', recency: 44 },
  { packId: 'space-1', packTitle: 'Space Krillion', playHref: '/space-krillion', category: 'science', recency: 55 },
  { packId: 'geography-1', packTitle: 'Geography Krillion', playHref: '/geography-krillion', category: 'geography', recency: 42 },
  { packId: 'countries-1', packTitle: 'Countries Krillion', playHref: '/countries-krillion', category: 'geography', recency: 43 },
  { packId: 'farflung-1', packTitle: 'Farflung', playHref: '/farflung', category: 'geography', recency: 36 },
  { packId: 'movies-1', packTitle: 'Movies Krillion', playHref: '/movies-krillion', category: 'entertainment', recency: 56 },
  { packId: 'music-1', packTitle: 'Music Krillion', playHref: '/music-krillion', category: 'entertainment', recency: 58 },
  { packId: 'stranger-things-1', packTitle: 'Stranger Things Krillion', playHref: '/stranger-things-krillion', category: 'entertainment', recency: 30 },
  { packId: 'minecraft-unlimited-1', packTitle: 'Minecraft Krillion', playHref: '/minecraft-krillion-game', category: 'entertainment', recency: 32 },
  { packId: 'pokemon-unlimited-1', packTitle: 'Pokémon Krillion', playHref: '/pokemon-krillion', category: 'entertainment', recency: 34 },
  { packId: 'classic-1', packTitle: 'Unlimited Krillion', playHref: '/unlimited-krillion', category: 'general', recency: 20 },
  { packId: 'classic-2', packTitle: 'Unlimited Krillion', playHref: '/unlimited-krillion', category: 'general', recency: 21 },
  { packId: 'classic-3', packTitle: 'Unlimited Krillion', playHref: '/unlimited-krillion', category: 'general', recency: 22 },
  { packId: 'classic-4', packTitle: 'Unlimited Krillion', playHref: '/unlimited-krillion', category: 'general', recency: 23 },
  { packId: 'classic-5', packTitle: 'Unlimited Krillion', playHref: '/unlimited-krillion', category: 'general', recency: 24 },
  { packId: 'wordplay-1', packTitle: 'Wordplay Krillion', playHref: '/wordplay-krillion', category: 'general', recency: 46 },
  { packId: 'oik-1', packTitle: 'One in a Krillion', playHref: '/one-in-a-krillion', category: 'general', recency: 47 },
  { packId: 'food-1', packTitle: 'Food Krillion', playHref: '/food-krillion', category: 'general', recency: 57 },
  { packId: 'east-asian-food-1', packTitle: 'East Asian Food Krillion', playHref: '/east-asian-food-krillion', category: 'general', recency: 62 },
  { packId: 'east-asian-food-or-drink-1', packTitle: 'East Asian Food or Drink Krillion', playHref: '/east-asian-food-or-drink-krillion', category: 'general', recency: 63 },
  { packId: 'history-1', packTitle: 'History Krillion', playHref: '/history-krillion', category: 'general', recency: 59 },
  { packId: 'wonderhop-1', packTitle: 'WonderHop', playHref: '/wonderhop', category: 'general', recency: 35 },
];

/** Archive only needs prompt text — wordplay packs use rules, not answer arrays. */
type CatalogPack = {
  prompts: { id: string; prompt: string }[];
};

const PACK_BY_ID: Record<string, CatalogPack> = {
  'animal-1': animal1,
  'great-ape-1': greatApe1,
  'sports-unlimited-1': sportsUnlimited1,
  'long-shot-unlimited-1': longShotUnlimited1,
  'gridiron-1': gridiron1,
  'soccer-1': soccer1,
  'basketball-1': basketball1,
  'science-1': science1,
  'medical-1': medical1,
  'space-1': space1,
  'geography-1': geography1,
  'countries-1': countries1,
  'farflung-1': farflung1,
  'movies-1': movies1,
  'music-1': music1,
  'stranger-things-1': strangerThings1,
  'minecraft-unlimited-1': minecraftUnlimited1,
  'pokemon-unlimited-1': pokemonUnlimited1,
  'classic-1': classic1,
  'classic-2': classic2,
  'classic-3': classic3,
  'classic-4': classic4,
  'classic-5': classic5,
  'wordplay-1': wordplay1,
  'oik-1': oik1,
  'food-1': food1,
  'east-asian-food-1': eastAsianFood1,
  'east-asian-food-or-drink-1': eastAsianFoodOrDrink1,
  'history-1': history1,
  'wonderhop-1': wonderhop1,
};

function categoryLabel(id: ArchiveCategoryId): string {
  return ARCHIVE_CATEGORIES.find((c) => c.id === id)?.title ?? id;
}

function slugifyPrompt(promptId: string, prompt: string): string {
  const base = prompt
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
  return `${promptId}-${base}`.replace(/-+/g, '-');
}

let _cache: ArchiveQuestion[] | null = null;

/** All catalogued questions (prompt text only). */
export function listArchiveQuestions(): ArchiveQuestion[] {
  if (_cache) return _cache;

  const out: ArchiveQuestion[] = [];
  for (const source of SOURCES) {
    const pack = PACK_BY_ID[source.packId];
    if (!pack) continue;
    for (const p of pack.prompts) {
      out.push({
        slug: slugifyPrompt(p.id, p.prompt),
        promptId: p.id,
        prompt: p.prompt,
        category: source.category,
        categoryLabel: categoryLabel(source.category),
        packId: source.packId,
        packTitle: source.packTitle,
        playHref: source.playHref,
        recency: source.recency,
        answerCountKnown: false,
      });
    }
  }

  out.sort((a, b) => b.recency - a.recency || a.prompt.localeCompare(b.prompt));
  _cache = out;
  return out;
}

export function getArchiveQuestionBySlug(slug: string): ArchiveQuestion | null {
  return listArchiveQuestions().find((q) => q.slug === slug) ?? null;
}

export function listArchiveQuestionsByCategory(
  category: ArchiveCategoryId
): ArchiveQuestion[] {
  return listArchiveQuestions().filter((q) => q.category === category);
}

/** Featured “popular” packs — static, honestly labeled (no view analytics). */
export const FEATURED_ARCHIVE_MODES = [
  { title: 'One in a Krillion', href: '/one-in-a-krillion', note: 'Core rare-answer flagship' },
  { title: 'Animal Krillion', href: '/krillion-animal', note: 'Wildlife rarity' },
  { title: 'Wordplay Krillion', href: '/wordplay-krillion', note: 'Language rarity' },
  { title: 'Science Krillion', href: '/science-krillion', note: 'STEM rarity' },
  { title: 'Medical Krillion', href: '/medical-krillion', note: 'Clinical vocabulary' },
  { title: 'Great Ape Krillion', href: '/great-ape-krillion', note: 'Primates only' },
  { title: 'Farflung', href: '/farflung', note: 'Distant places' },
  { title: 'WonderHop', href: '/wonderhop', note: 'Wonderland hops' },
  { title: 'Gridiron Krillion', href: '/gridiron-krillion', note: 'American football' },
] as const;
