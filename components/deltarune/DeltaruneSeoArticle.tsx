import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { DELTARUNE_CONFIG } from '@/lib/dive/deltarune';

const TIERS = [
  { name: 'Common Discovery', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Unusual Discovery', pts: '20', note: 'Solid RPG recall' },
  { name: 'Rare Discovery', pts: '40', note: 'Specific and less shared' },
  { name: 'Dark World Secret', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Legendary Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Deltarune Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Light World Visitor', note: 'Beginner' },
  { name: 'Dark World Explorer', note: 'Getting started' },
  { name: 'Darkner Hunter', note: 'Finding unusual answers' },
  { name: 'Castle Conqueror', note: 'High-scoring player' },
  { name: 'Deltarune Legend', note: 'Ultimate rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Characters & Allies',
    body: 'Main characters, classmates, allies, mysterious figures, and supporting cast — with accepted aliases.',
  },
  {
    title: 'Dark Worlds & Locations',
    body: 'Dark World areas, castles, towns, dungeons, Hometown spots, and important places.',
  },
  {
    title: 'Enemies & Bosses',
    body: 'Darkners, enemies, bosses, and unusual encounters across released chapters.',
  },
  {
    title: 'Items & Equipment',
    body: 'Weapons, armor, healing items, key items, and special objects.',
  },
  {
    title: 'Abilities & Battles',
    body: 'ACT options, spells, battle mechanics, attacks, and special abilities.',
  },
  {
    title: 'Secrets & Lore',
    body: 'Hidden details, mysteries, important events, relationships, and story knowledge.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Deltarune Krillion?',
    a: 'Deltarune Krillion is an original RPG rarity challenge on KrillionPro inspired by the world of Deltarune. You answer seven game-related prompts; uncommon valid answers score more. Unofficial fan-made trivia — not affiliated with Deltarune or its rights holder.',
  },
  {
    q: 'Can I play Deltarune Krillion online for free?',
    a: 'Yes. Play free in your browser on KrillionPro — no download or account required for the core challenge.',
  },
  {
    q: 'How many rounds are included?',
    a: `Seven rounds, ${DELTARUNE_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Are questions based on all released chapters?',
    a: 'The curated bank is chapter-aware and covers released-chapter knowledge (characters, places, items, battles, lore). Prompts are tagged for expansion as new chapters land. Mild spoiler risk if you have not finished a chapter — play after you are comfortable with that content.',
  },
  {
    q: 'Are characters, bosses, and items included?',
    a: 'Yes. Categories span characters and allies, Dark Worlds and locations, enemies and bosses, items and equipment, abilities and battles, and secrets and lore.',
  },
  {
    q: 'How are rare answers calculated?',
    a: 'An answer must be correct first (matched against the curated bank, including aliases). Among valid answers, rarer curated tiers score more. KrillionPro uses curated rarity bands for fairness — not a live “how many players typed this today” percentage.',
  },
  {
    q: 'Can I replay the challenge?',
    a: 'Yes. Finish a run and use Play Again for another seven-round challenge from the same Deltarune pack.',
  },
] as const;

export const DELTARUNE_FAQ_ITEMS = FAQS;

export default function DeltaruneSeoArticle() {
  return (
    <article
      aria-labelledby="dr-seo-heading"
      className="border-t border-fuchsia-400/25 bg-[#0a0614] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-fuchsia-300 sm:text-[9px]`}
        >
          Deltarune Krillion · RPG rarity challenge
        </p>
        <h2
          id="dr-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Enter the Dark World. Discover the Rare Answer.
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Think you know Deltarune? Explore its mysterious world, uncover unusual answers, and prove
          your knowledge in seven challenging rounds.
        </p>
        <p
          className={`${bodyFont.className} mt-4 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-50`}
        >
          Unofficial fan-made game on KrillionPro. Not affiliated with, endorsed by, or connected to
          Deltarune or its rights holder. Original interface artwork only — no official sprites,
          music, logos, or promotional art.
        </p>
        <p className="mt-5">
          <a
            href="#dr-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-fuchsia-300/70 bg-gradient-to-r from-fuchsia-400 via-violet-600 to-indigo-950 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Deltarune Krillion
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Deltarune Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              An original <strong className="text-white">RPG rarity challenge</strong> inspired by
              Deltarune’s characters, Dark Worlds, items, enemies, and mysteries — not a
              single-correct quiz and not an official product. Type one valid answer per round.
              Correct answers earn rarity points; uncommon valid answers score more.
            </p>
            <p>
              Example energy: “Name a character from Deltarune.” Kris and Susie count. So can Hathy,
              Tasque Manager, or quieter Hometown faces when the bank knows them. Skip the first
              party member if you want depth.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Deltarune Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Enter the challenge.</li>
            <li>Read the question.</li>
            <li>Type one valid answer within {DELTARUNE_CONFIG.promptSeconds} seconds.</li>
            <li>Discover your rarity points.</li>
            <li>Complete seven rounds.</li>
            <li>Unlock your final rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/dr-prompt.webp?v=1"
            alt="Deltarune Krillion prompt with timer, answer field, Pass and Submit"
            caption="Playable interface — RPG question, countdown, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Deltarune Krillion categories
          </h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-fuchsia-400/20 bg-[#12081f]/90 p-4"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-fuchsia-200`}>
                  {c.title}
                </h4>
                <p className={`${bodyFont.className} mt-2 text-sm leading-relaxed text-slate-400`}>
                  {c.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            These are original game tiers — not official Deltarune classifications. An answer must be
            correct before rarity applies. Spelling aliases are accepted when they match the bank.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#12081f]/90 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-fuchsia-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/dr-reveal.webp?v=1"
            alt="Deltarune Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="rarity-how-heading">
          <h3 id="rarity-how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How the rarity system works
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              The game checks whether an answer is correct before calculating rarity. The judge
              normalizes spelling and checks aliases against the curated, chapter-aware pack. Wrong
              answers score zero for that round only.
            </p>
            <p>
              A well-known character might sit in a lower rarity band if many players would submit
              it. A valid, less frequently chosen character, item, or lore detail can earn more.
              Correctness and rarity stay separate: rare nonsense never scores.
            </p>
          </div>
          <ArticleShot
            src="/screenshots/dr-miss.webp?v=1"
            alt="Deltarune Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, then continue. Earlier score stays."
          />
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Player ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Deltarune Legend'
                    ? 'border-fuchsia-400/40 bg-fuchsia-500/10'
                    : 'border-white/10 bg-[#12081f]/90'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/dr-results.webp?v=1"
            alt="Deltarune Krillion results with rank, score, and rundown"
            caption="Final results — rank, score, prompt rundown, Play Again."
          />
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Special game features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Seven-round challenge</li>
            <li>{DELTARUNE_CONFIG.promptSeconds}-second countdown</li>
            <li>Pixel-art RPG interface with Dark World atmosphere</li>
            <li>Dark World–inspired rarity meter</li>
            <li>Character, location, enemy, item, ability, and lore question sets</li>
            <li>Final rank and score screen</li>
            <li>Replay challenge</li>
            <li>
              Optional{' '}
              <Link href="/leaderboards" className="font-semibold text-fuchsia-300 hover:underline">
                leaderboards
              </Link>{' '}
              hub as boards expand
            </li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="faq-heading">
          <h3 id="faq-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Frequently asked questions
          </h3>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#12081f]/90 px-5 py-4 open:border-fuchsia-400/30"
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
        </section>

        <section className="mt-12" aria-labelledby="more-heading">
          <h3 id="more-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Related games
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            <li>
              <Link
                href="/stranger-things-krillion"
                className="font-semibold text-fuchsia-300 hover:underline"
              >
                Stranger Things Krillion
              </Link>
            </li>
            <li>
              <Link
                href="/variant-marvel-krillion"
                className="font-semibold text-fuchsia-300 hover:underline"
              >
                Marvel Krillion
              </Link>
            </li>
            <li>
              <Link href="/wonderhop" className="font-semibold text-fuchsia-300 hover:underline">
                WonderHop
              </Link>
            </li>
            <li>
              <Link
                href="/one-in-a-krillion"
                className="font-semibold text-fuchsia-300 hover:underline"
              >
                One in a Krillion
              </Link>
            </li>
            <li>
              <Link href="/unkrillion" className="font-semibold text-fuchsia-300 hover:underline">
                Unkrillion
              </Link>
            </li>
            <li>
              <Link
                href="/wordplay-krillion"
                className="font-semibold text-fuchsia-300 hover:underline"
              >
                Wordplay Krillion
              </Link>
            </li>
            <li>
              <Link
                href="/doomscrolling-krillion"
                className="font-semibold text-fuchsia-300 hover:underline"
              >
                Doomscrolling Krillion
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
