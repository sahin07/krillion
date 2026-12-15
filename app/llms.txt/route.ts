import { SITE_CONFIG } from '@/lib/site-data';

export const dynamic = 'force-static';

/**
 * /llms.txt — curated map for LLM / AI agents (llmstxt.org-style).
 * Plain text markdown; not a robots replacement.
 */
export function GET() {
  const base = SITE_CONFIG.url.replace(/\/$/, '');
  const body = `# ${SITE_CONFIG.name}

> ${SITE_CONFIG.description}

Base URL: ${base}/

KrillionPro is an independent rare-answer trivia site. Open prompts, curated valid answers, uncommon correct picks score more. Fan-made themed modes include trademark disclaimers and do not use official logos. We never publish Daily Dive answer spoilers.

## Play

- [Home / Daily Dive](${base}/): Shared daily rare-answer dive
- [Daily Challenge](${base}/daily-challenge): Dedicated daily page
- [Variant Daily Game](${base}/variant-daily-game): One-question daily rarity challenge (UTC reset, one attempt, streaks)
- [Unlimited Krillion](${base}/unlimited-krillion): Free endless / infinite practice (Krillion unlimited game), no account required
- [Games hub](${base}/games): All live modes
- [Categories](${base}/krillion-categories): Theme pack index
- [Krillion Archive](${base}/krillion-archive): Dates + question browser (no answer dumps)

## Guides

- [How to play Krillion](${base}/how-to-play-krillion)
- [What is a Krillion?](${base}/what-is-a-krillion)
- [What is Too Clever in Krillion?](${base}/what-is-too-clever-in-krillion)
- [Answers today (hints only)](${base}/guides/answers-today)
- [Krillion answers hub](${base}/krillion-answers): Anti-spoiler hub — never answer dumps
- [Krillion variants](${base}/krillion-variants): Themed modes + nickname family tree
- [Is Krillion AI?](${base}/is-krillion-ai)
- [Medrare](${base}/medrare): Medical × rare brand explainer
- [Mineillion](${base}/mineillion): Mineillion-branded Minecraft rarity adventure (fan-made; not affiliated with Mojang)
- [Pokekrillion](${base}/pokekrillion): Pokémon × rare nickname → Pokémon Krillion
- [Ocean Quahog](${base}/ocean-quahog): Rare ocean-culture explainer
- [Opposite of Krillion](${base}/opposite-of-krillion): Reverse / Noillirk scoring flip explainer
- [Guides hub](${base}/guides)
- [Reverse Krillion](${base}/reverse-krillion): Playable opposite mode
- [Noillirk](${base}/noillirk): Krillion backwards playable brand

## Themed modes (fan-made where noted)

- [Minecraft Krillion](${base}/minecraft-krillion-game)
- [Pokémon Krillion](${base}/pokemon-krillion)
- [Fortnite Krillion](${base}/fortnite-krillion)
- [Hunger Games Krillion](${base}/hunger-games-krillion)
- [Christmas Krillion](${base}/christmas-krillion)
- [Baseball Krillion](${base}/baseball-krillion): Baseball rare-answer diamond challenge
- [MLB Krillion](${base}/mlb-krillion): MLB-facing landing for the same baseball pack (fan-made; not affiliated)
- [Asian Food Krillion](${base}/asian-food-krillion): Asian food games directory
- [East Asian Food Krillion](${base}/east-asian-food-krillion)
- [East Asian Food or Drink Krillion](${base}/east-asian-food-or-drink-krillion)
- [Food Krillion](${base}/food-krillion)
- [Curryillion](${base}/curryillion): Curry rarity challenge — Indian, Thai, Japanese, and global curry culture
- [Soccer Krillion](${base}/soccer-krillion): Soccer / football rare-answer pitch challenge
- [La Liga Krillion](${base}/la-liga-krillion): La Liga–facing landing for the same soccer pack (fan-made; not affiliated)
- [Premier League Krillion](${base}/premier-league-krillion): Original football rarity challenge (PL-flavoured bank; fan-made)
- [Champions League Krillion](${base}/champions-league-krillion): Original European football rarity (UCL / European Cup bank; fan-made)
- [Brawl Stars Krillion](${base}/brawl-stars-krillion)
- [Starillion](${base}/starillion-brawl-stars): Starillion-branded Brawl Stars rarity arena (fan-made; not affiliated with Supercell)
- [Frat Krillion](${base}/frat-krillion): College culture rarity — Greek letters, campus traditions (fan-made; not an official fraternity product)
- [UFC Krillion](${base}/ufc-krillion)
- [Stranger Things Krillion](${base}/stranger-things-krillion)
- [Deltarune Krillion](${base}/deltarune-krillion): Dark World RPG rarity challenge (fan-made; not affiliated)
- [Marvel Krillion](${base}/variant-marvel-krillion): variant marvel krillion superhero rarity (fan-made; not affiliated)
- [Medical Krillion](${base}/medical-krillion)
- [Animal Krillion](${base}/krillion-animal)
- [Zebra Krillion](${base}/zebra-krillion): Zebra species, stripes, habitats, and African wildlife rarity
- [Farflung](${base}/farflung)
- [Unkrillion](${base}/unkrillion)
- [Unkrillion Unlimited](${base}/unkrillion-unlimited): Endless unusual-answer challenges (Continue / End Run)
- [Too Clever Krillion](${base}/too-clever-krillion): Riddles / lateral-thinking rarity challenge
- [Bible Krillion](${base}/bible-krillion): Bible knowledge rarity challenge (66-book Protestant canon v1)
- [One in a Krillion](${base}/one-in-a-krillion)
- [Wordplay Krillion](${base}/wordplay-krillion)

## Legal

- [About](${base}/about)
- [Contact](${base}/contact)
- [Privacy](${base}/privacy)
- [Terms](${base}/terms)

## Crawl

- Sitemap: ${base}/sitemap.xml
- Robots: ${base}/robots.txt
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
