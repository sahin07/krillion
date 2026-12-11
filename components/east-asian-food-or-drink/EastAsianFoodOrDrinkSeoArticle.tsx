import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { EAFD_CONFIG } from '@/lib/dive/east-asian-food-or-drink';

const TIERS = [
  { name: 'Common', pts: '10', note: 'Popular pick many players name' },
  { name: 'Unusual', pts: '20', note: 'Solid menu recall' },
  { name: 'Rare', pts: '40', note: 'Specific and less shared · + rare bonus from 60+' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Ultra Rare', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Legendary', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Food Explorer', range: '0–99', note: 'Beginner' },
  { name: 'Culinary Adventurer', range: '100–199', note: 'Intermediate' },
  { name: 'Rare Taste Hunter', range: '200–299', note: 'Advanced' },
  { name: 'East Asian Food Master', range: '300–399', note: 'Expert' },
  { name: 'East Asian Food Legend', range: '400+', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Japanese Food and Drinks',
    body: 'Sushi, ramen, udon, soba, tempura, onigiri, matcha, sake, amazake, and ramune.',
  },
  {
    title: 'Chinese Food and Drinks',
    body: 'Dim sum, baozi, jiaozi, mapo tofu, hot pot, congee, chrysanthemum tea, and soy milk.',
  },
  {
    title: 'Korean Food and Drinks',
    body: 'Kimchi, bibimbap, tteokbokki, japchae, bulgogi, bingsu, sujeonggwa, and sikhye.',
  },
  {
    title: 'Taiwanese Food and Drinks',
    body: 'Beef noodle soup, lu rou fan, gua bao, oyster omelette, stinky tofu, bubble tea, and winter melon tea.',
  },
  {
    title: 'East Asian Desserts and Sweets',
    body: 'Mochi, dorayaki, taiyaki, daifuku, tangyuan, mooncakes, and injeolmi.',
  },
  {
    title: 'East Asian Drinks',
    body: 'Matcha, oolong, jasmine tea, barley tea, ramune, sikhye, and amazake.',
  },
  {
    title: 'Street Food and Snacks',
    body: 'Takoyaki, yakitori, egg tarts, scallion pancakes, Korean corn dogs, and rice crackers.',
  },
] as const;

const HOW_STEPS = [
  'Click Play Now.',
  'Read the question carefully.',
  'Think of a valid East Asian food or drink.',
  `Enter your answer before the timer expires (${EAFD_CONFIG.promptSeconds}s).`,
  'Discover your answer’s rarity and score.',
  'Complete all seven rounds.',
  'Check your final rank.',
] as const;

const FAQS = [
  {
    q: 'What is East Asian Food or Drink Krillion?',
    a: 'It is an online food-and-drink rarity game where players name East Asian dishes, snacks, desserts, and beverages to earn points based on how uncommon their valid answers are within the curated bank.',
  },
  {
    q: 'Is East Asian Food or Drink Krillion free to play?',
    a: 'Yes. Play free directly in your browser on KrillionPro — no download or account required.',
  },
  {
    q: 'What countries are included?',
    a: 'The main game covers Chinese, Japanese, Korean, and Taiwanese food and drink traditions. East Asia is not one uniform cuisine — prompts mix country-specific and broader regional questions.',
  },
  {
    q: 'Can I name a drink instead of food?',
    a: 'Yes when the question allows either. Some rounds are drink-focused, dessert-focused, or country-limited — read each prompt carefully.',
  },
  {
    q: 'How does the rarity score work?',
    a: 'Answers are validated first against the curated bank (including aliases). Accepted answers land in rarity bands from Common (10) to Legendary (100). Incorrect answers never score, even if obscure.',
  },
  {
    q: 'Can I submit unusual or traditional foods?',
    a: 'Yes, provided the answer is a genuine food or drink that matches the question and appears in the accepted bank for that prompt.',
  },
  {
    q: 'How many rounds are there?',
    a: `Seven rounds, ${EAFD_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Can I play on mobile?',
    a: 'Yes. The layout supports desktop, tablet, and mobile browsers.',
  },
  {
    q: 'Is this an official Krillion game?',
    a: 'No. It is an independently developed rare-answer mode on KrillionPro and does not imply affiliation with any other brand named Krillion.',
  },
] as const;

export const EAST_ASIAN_FOOD_OR_DRINK_FAQ_ITEMS = FAQS;

export default function EastAsianFoodOrDrinkSeoArticle() {
  return (
    <article
      aria-labelledby="eafd-seo-heading"
      className="border-t border-lime-500/25 bg-[#0f0b07] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <nav aria-label="Breadcrumb" className={`${bodyFont.className} text-sm text-slate-400`}>
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-lime-300 hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/asian-food-krillion" className="hover:text-lime-300 hover:underline">
                Asian Food Krillion
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-300">East Asian Food or Drink</li>
          </ol>
        </nav>

        <p
          className={`${pixelFont.className} mt-6 text-[8px] uppercase tracking-[0.18em] text-lime-300 sm:text-[9px]`}
        >
          East Asian Food or Drink Krillion · Guide
        </p>
        <h2
          id="eafd-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          How to play East Asian Food or Drink Krillion
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          The challenge above is the full playable game. Use this guide for instructions, categories,
          scoring, ranks, and related Asian food challenges.
        </p>
        <p className="mt-5">
          <a
            href="#east-asian-food-or-drink-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-lime-300/70 bg-gradient-to-r from-lime-500 to-orange-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            {HOW_STEPS.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <ArticleShot
            src="/screenshots/eafd-prompt.webp?v=2"
            alt="East Asian Food or Drink Krillion prompt with timer, answer field, Pass and Submit"
            caption="Prompt view — question, countdown, answer field, Pass / Submit."
          />
        </section>

        <section id="eafd-categories" className="mt-12 scroll-mt-24" aria-labelledby="categories-heading">
          <h3
            id="categories-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Question categories
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Prompts mix country-based and food-type questions across Chinese, Japanese, Korean, and
            Taiwanese traditions — not one uniform “Asian” cuisine. Examples below are themes, not
            official rarity rankings.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-lime-500/25 bg-[#1a140c]/80 p-5"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-lime-200`}>
                  {c.title}
                </h4>
                <p className={`${bodyFont.className} mt-2 text-sm leading-relaxed text-slate-300`}>
                  {c.body}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Correctness is checked first against the curated bank (including aliases). Only valid
            answers receive rarity points. Obscure wrong answers never score.
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#1a140c]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/eafd-reveal.webp?v=2"
            alt="East Asian Food or Drink Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
          <ArticleShot
            src="/screenshots/eafd-miss.webp?v=2"
            alt="East Asian Food or Drink Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final ranks
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            After seven rounds, your total score maps to a themed rank:
          </p>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'East Asian Food Legend'
                    ? 'border-lime-400/40 bg-lime-500/10'
                    : 'border-white/10 bg-[#1a140c]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-amber-300/90">{r.range}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/eafd-results.webp?v=2"
            alt="East Asian Food or Drink Krillion final results with rank and score"
            caption="Results — final rank, score, prompt rundown, Play Again."
          />
        </section>

        <section className="mt-12" aria-labelledby="about-heading">
          <h3 id="about-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What makes this game interesting?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              East Asian cuisine includes many food traditions — Japanese noodles, Chinese dumplings,
              Korean street food, Taiwanese drinks. The challenge is not only knowing popular dishes.
              Players must think of answers others might overlook.
            </p>
            <p>
              The dive combines food knowledge, cultural discovery, quick thinking, and rarity scoring
              in a short seven-round run.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Live game features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Food-or-drink mixed prompts (when the question allows either)</li>
            <li>Country-flavoured rounds (Japan, China, Korea, Taiwan themes)</li>
            <li>Rare-answer reveal with tier, points, and streak bonuses</li>
            <li>Seven rounds · {EAFD_CONFIG.promptSeconds}s each · final rank</li>
            <li>Accepted aliases and spelling variants in the curated bank</li>
          </ul>
          <p className={`${bodyFont.className} mt-4 text-sm text-slate-400`}>
            Daily challenge, public leaderboards, and personal-best tracking are not on this page yet
            — they will appear only when implemented.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="related-heading">
          <h3 id="related-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            More challenges to explore
          </h3>
          <ul className="mt-6 space-y-3">
            <li>
              <Link
                href="/asian-food-krillion"
                className="block rounded-2xl border border-lime-500/25 bg-[#1a140c]/80 p-5 transition-colors hover:border-lime-400/50"
              >
                <span className={`${displayFont.className} text-lg font-bold text-white`}>
                  Asian Food Krillion
                </span>
                <span className={`${bodyFont.className} mt-1 block text-sm text-slate-300`}>
                  Explore the wider collection of Asian food rarity games.
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/east-asian-food-krillion"
                className="block rounded-2xl border border-lime-500/25 bg-[#1a140c]/80 p-5 transition-colors hover:border-lime-400/50"
              >
                <span className={`${displayFont.className} text-lg font-bold text-white`}>
                  East Asian Food Krillion
                </span>
                <span className={`${bodyFont.className} mt-1 block text-sm text-slate-300`}>
                  Dish- and technique-forward East Asian rarity dive.
                </span>
              </Link>
            </li>
            <li>
              <Link
                href="/food-krillion"
                className="block rounded-2xl border border-lime-500/25 bg-[#1a140c]/80 p-5 transition-colors hover:border-lime-400/50"
              >
                <span className={`${displayFont.className} text-lg font-bold text-white`}>
                  Food Krillion
                </span>
                <span className={`${bodyFont.className} mt-1 block text-sm text-slate-300`}>
                  General kitchen rarity — dishes, spices, cuisines, techniques.
                </span>
              </Link>
            </li>
          </ul>
          <p
            className={`${pixelFont.className} mt-6 text-[8px] uppercase tracking-wider text-slate-500`}
          >
            Upcoming
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              'Japanese Food Krillion',
              'Korean Food Krillion',
              'Chinese Food Krillion',
              'Taiwanese Food Krillion',
            ].map((title) => (
              <li
                key={title}
                className="rounded-xl border border-dashed border-white/15 bg-[#1a140c]/50 px-4 py-3"
              >
                <span className={`${bodyFont.className} text-sm text-slate-400`}>{title}</span>
                <span
                  className={`${pixelFont.className} ml-2 text-[7px] uppercase tracking-wider text-amber-200/70`}
                >
                  Coming Soon
                </span>
              </li>
            ))}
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
                className="rounded-2xl border border-white/10 bg-[#1a140c]/80 px-5 py-4 open:border-lime-400/30"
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
      </div>
    </article>
  );
}
