import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { FOOD_CONFIG } from '@/lib/dive/food';

const TIERS = [
  { name: 'Common Bite', pts: '10', note: 'Menu favorite' },
  { name: 'Known Flavor', pts: '20', note: 'Solid kitchen recall' },
  { name: 'Uncommon Bite', pts: '40', note: 'Specific and less shared' },
  { name: 'Rare Plate', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Obscure Taste', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Food Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Food Rookie', note: 'Beginner' },
  { name: 'Curious Prep Cook', note: 'Intermediate' },
  { name: 'Sous Explorer', note: 'Advanced' },
  { name: 'Head Chef', note: 'Expert' },
  { name: 'Food Legend', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Dishes and pasta',
    body: 'Familiar plates plus quieter shapes and regional specialties.',
  },
  {
    title: 'Spices and herbs',
    body: 'Everyday seasonings and the rarer aromatics cooks chase.',
  },
  {
    title: 'World cuisines',
    body: 'Major food traditions and less-named regional kitchens.',
  },
  {
    title: 'Techniques',
    body: 'From grill and braise to confit, temper, and chiffonade.',
  },
  {
    title: 'Drinks and sweets',
    body: 'Beverages, fermented bites, cheeses, and desserts.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Food Krillion?',
    a: 'Food Krillion is an original food-and-drink rare-answer game on KrillionPro. You answer seven kitchen prompts with curated correct flavors; uncommon accepted answers score more.',
  },
  {
    q: 'Is Food Krillion free to play?',
    a: 'Yes. Play Food Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Food Krillion?',
    a: `Start service, read each food prompt, type a correct answer within ${FOOD_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final food rank.`,
  },
  {
    q: 'How does food rarity scoring work?',
    a: 'Accepted answers land in bands from Common Bite (10) to Food Legend (100). Rare Plate and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'What food topics are included?',
    a: 'Dishes, spices, world cuisines, cooking techniques, cheeses and ferments, drinks, and desserts.',
  },
  {
    q: 'Can I play Food Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate food names accepted?',
    a: 'Yes. Common English names and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${FOOD_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How can I earn the highest score?',
    a: 'Skip the first menu answer, aim for Obscure Taste and Food Legend hits, and protect your streak.',
  },
] as const;

export const FOOD_FAQ_ITEMS = FAQS;

export default function FoodSeoArticle() {
  return (
    <article
      aria-labelledby="food-seo-heading"
      className="border-t border-lime-500/25 bg-[#0f0b07] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-lime-300 sm:text-[9px]`}
        >
          Food Krillion · Think rarer. Taste deeper.
        </p>
        <h2
          id="food-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Food Krillion — rare-answer kitchen guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Test your food knowledge. Discover uncommon flavors. Earn your chef rank. The interface
          above is the full playable mode — this guide covers scoring, categories, ranks, and tips.
        </p>
        <p className="mt-5">
          <a
            href="#food-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-lime-300/70 bg-gradient-to-r from-lime-500 to-orange-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Food Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A food-and-drink <strong className="text-white">rare-answer challenge</strong>. Players
              receive open-ended kitchen prompts. Multiple answers may be correct.
            </p>
            <p>
              Less common correct flavors earn more points. The objective is to complete seven rounds
              with the highest score and food rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Food Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your kitchen expedition.</li>
            <li>Read the food prompt.</li>
            <li>Think of a correct culinary answer that fits.</li>
            <li>Enter your answer before the timer expires ({FOOD_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and food rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/food-prompt.webp?v=1-w"
            alt="Food Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — food question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Food rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted flavor lands in a rarity band. Only curated correct answers (with aliases)
            score:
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
            src="/screenshots/food-reveal.webp?v=1-w"
            alt="Food Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore food question categories
          </h3>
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

        <section className="mt-12" aria-labelledby="features-heading">
          <h3 id="features-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Special game features
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Seven-round food challenge</li>
            <li>Dishes, spices, cuisines, techniques, drinks, sweets</li>
            <li>Rare-answer scoring</li>
            <li>Food rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted food names</li>
            <li>Streak bonuses</li>
            <li>Final score and achievement ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/food-miss.webp?v=1-w"
            alt="Food Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare food answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first menu item everyone names.</li>
            <li>Remember quieter spices, techniques, and regional sweets.</li>
            <li>Use accepted English names and well-known aliases.</li>
            <li>Make sure your answer actually fits the prompt.</li>
            <li>Protect your streak — consecutive hits add bonus points.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and food ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Food Legend'
                    ? 'border-lime-400/40 bg-lime-500/10'
                    : 'border-white/10 bg-[#1a140c]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/food-results.webp?v=1-w"
            alt="Food Krillion final results with rank, score, and rundown"
            caption="Final results — food rank, score, prompt rundown, and Play Again."
          />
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

        <section className="mt-12" aria-labelledby="more-heading">
          <h3 id="more-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            More games to explore
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            <li>
              <Link href="/curryillion" className="font-semibold text-lime-300 hover:underline">
                Curryillion
              </Link>{' '}
              — Indian-led global curry rarity challenge
            </li>
            <li>
              <Link
                href="/asian-food-krillion"
                className="font-semibold text-lime-300 hover:underline"
              >
                Asian Food Krillion hub
              </Link>{' '}
              — regional Asian food challenges
            </li>
            <li>
              <Link
                href="/east-asian-food-krillion"
                className="font-semibold text-lime-300 hover:underline"
              >
                East Asian Food Krillion
              </Link>
            </li>
            <li>
              <Link href="/movies-krillion" className="font-semibold text-lime-300 hover:underline">
                Movies Krillion
              </Link>
            </li>
            <li>
              <Link href="/geography-krillion" className="font-semibold text-lime-300 hover:underline">
                Geography Krillion
              </Link>
            </li>
            <li>
              <Link href="/science-krillion" className="font-semibold text-lime-300 hover:underline">
                Science Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-categories" className="font-semibold text-lime-300 hover:underline">
                Krillion Categories
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-lime-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
