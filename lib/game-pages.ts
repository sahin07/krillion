export type RelatedGameLink = {
  id: string;
  label: string;
  href: string;
};

/** Shared related-game pills for every game page (krillion.cc pattern) */
export const RELATED_GAMES: RelatedGameLink[] = [
  { id: 'categories', label: 'Categories', href: '/krillion-categories' },
  { id: 'archive', label: 'Krillion Archive', href: '/krillion-archive' },
  { id: 'how-to-play', label: 'How to Play', href: '/how-to-play-krillion' },
  { id: 'what-is-a-krillion', label: 'What is a Krillion?', href: '/what-is-a-krillion' },
  { id: 'is-krillion-ai', label: 'Is Krillion AI?', href: '/is-krillion-ai' },
  { id: 'i-am-one-in-a-krillion', label: 'I am one in a krillion', href: '/i-am-one-in-a-krillion' },
  { id: 'daily', label: 'Daily Dive', href: '/daily-challenge' },
  { id: 'variant-daily', label: 'Variant Daily Game', href: '/variant-daily-game' },
  { id: 'one-in-a-krillion', label: 'One in a Krillion', href: '/one-in-a-krillion' },
  { id: 'unlimited', label: 'Unlimited Krillion', href: '/unlimited-krillion' },
  { id: 'reverse', label: 'Noillirk / Reverse', href: '/reverse-krillion' },
  { id: 'pokemon', label: 'Pokémon Krillion', href: '/pokemon-krillion' },
  { id: 'sports', label: 'Sports Krillion', href: '/sports-krillion' },
  { id: 'long-shot', label: 'Long Shot Krillion', href: '/long-shot-krillion' },
  { id: 'puffer-party', label: 'Puffer Party', href: '/puffer-party-krillion' },
  { id: 'cosmillion', label: 'Cosmillion', href: '/cosmillion' },
  { id: 'minecraft', label: 'Minecraft Krillion', href: '/minecraft-krillion-game' },
  {
    id: 'stranger-things',
    label: 'Stranger Things Krillion',
    href: '/stranger-things-krillion',
  },
  { id: 'deltarune', label: 'Deltarune Krillion', href: '/deltarune-krillion' },
  { id: 'marvel', label: 'Marvel Krillion', href: '/variant-marvel-krillion' },
  { id: 'farflung', label: 'Farflung', href: '/farflung' },
  { id: 'animal', label: 'Animal Krillion', href: '/krillion-animal' },
  { id: 'zebra', label: 'Zebra Krillion', href: '/zebra-krillion' },
  { id: 'wordplay', label: 'Wordplay Krillion', href: '/wordplay-krillion' },
  { id: 'science', label: 'Science Krillion', href: '/science-krillion' },
  { id: 'medical', label: 'Medical Krillion', href: '/medical-krillion' },
  { id: 'great-ape', label: 'Great Ape Krillion', href: '/great-ape-krillion' },
  { id: 'wonderhop', label: 'WonderHop', href: '/wonderhop' },
  { id: 'geography', label: 'Geography Krillion', href: '/geography-krillion' },
  { id: 'countries', label: 'Countries Krillion', href: '/countries-krillion' },
  { id: 'space', label: 'Space Krillion', href: '/space-krillion' },
  { id: 'movies', label: 'Movies Krillion', href: '/movies-krillion' },
  { id: 'food', label: 'Food Krillion', href: '/food-krillion' },
  { id: 'curryillion', label: 'Curryillion', href: '/curryillion' },
  { id: 'asian-food', label: 'Asian Food Krillion', href: '/asian-food-krillion' },
  { id: 'east-asian-food', label: 'East Asian Food Krillion', href: '/east-asian-food-krillion' },
  {
    id: 'east-asian-food-or-drink',
    label: 'East Asian Food or Drink',
    href: '/east-asian-food-or-drink-krillion',
  },
  { id: 'history', label: 'History Krillion', href: '/history-krillion' },
  { id: 'music', label: 'Music Krillion', href: '/music-krillion' },
  { id: 'gridiron', label: 'Gridiron Krillion', href: '/gridiron-krillion' },
  { id: 'nfl', label: 'NFL Krillion', href: '/nfl-krillion' },
  { id: 'soccer', label: 'Soccer Krillion', href: '/soccer-krillion' },
  { id: 'la-liga', label: 'La Liga Krillion', href: '/la-liga-krillion' },
  { id: 'premier-league', label: 'Premier League Krillion', href: '/premier-league-krillion' },
  { id: 'champions-league', label: 'Champions League Krillion', href: '/champions-league-krillion' },
  { id: 'basketball', label: 'Basketball Krillion', href: '/basketball-krillion' },
  { id: 'plain', label: 'Plain Game', href: '/plain-game' },
  { id: 'doomscroll', label: 'Doomscrolling Krillion', href: '/doomscrolling-krillion' },
  { id: 'unkrillion', label: 'Unkrillion', href: '/unkrillion' },
  { id: 'unkrillion-unlimited', label: 'Unkrillion Unlimited', href: '/unkrillion-unlimited' },
  { id: 'too-clever', label: 'Too Clever Krillion', href: '/too-clever-krillion' },
  { id: 'bible', label: 'Bible Krillion', href: '/bible-krillion' },
  { id: 'ufc', label: 'UFC Krillion', href: '/ufc-krillion' },
  { id: 'brawl-stars', label: 'Brawl Stars Krillion', href: '/brawl-stars-krillion' },
  { id: 'starillion', label: 'Starillion', href: '/starillion-brawl-stars' },
  { id: 'frat', label: 'Frat Krillion', href: '/frat-krillion' },
  { id: 'fortnite', label: 'Fortnite Krillion', href: '/fortnite-krillion' },
  { id: 'hunger-games', label: 'Hunger Games Krillion', href: '/hunger-games-krillion' },
  { id: 'christmas', label: 'Christmas Krillion', href: '/christmas-krillion' },
  { id: 'baseball', label: 'Baseball Krillion', href: '/baseball-krillion' },
  { id: 'mlb', label: 'MLB Krillion', href: '/mlb-krillion' },
  { id: 'opposite-of-krillion', label: 'Opposite of Krillion', href: '/opposite-of-krillion' },
  { id: 'medrare', label: 'Medrare', href: '/medrare' },
  { id: 'mineillion', label: 'Mineillion', href: '/mineillion' },
  { id: 'pokekrillion', label: 'Pokekrillion', href: '/pokekrillion' },
  { id: 'krillion-variants', label: 'Krillion variants', href: '/krillion-variants' },
  { id: 'ocean-quahog', label: 'Ocean Quahog', href: '/ocean-quahog' },
  { id: 'leaderboards', label: 'Leaderboards', href: '/leaderboards' },
];

export function zoneForDepth(meters: number): { title: string; blurb: string } {
  if (meters < 200) {
    return { title: 'THE SUNLIT SHALLOWS', blurb: 'warm water. everything can see you.' };
  }
  if (meters < 1000) {
    return { title: 'THE TWILIGHT ZONE', blurb: 'the light fades. keep going deeper.' };
  }
  if (meters < 3800) {
    return { title: 'THE MIDNIGHT ZONE', blurb: 'dark water. rare answers live here.' };
  }
  if (meters < 6000) {
    return { title: 'THE WRECK', blurb: 'a ship that never reached the shore.' };
  }
  return { title: 'THE TRENCH', blurb: 'one in a krillion territory.' };
}
