import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { EAF_CONFIG } from '@/lib/dive/east-asian-food';

const TIERS = [
  { name: 'Common Bite', pts: '10', note: 'Popular dish everyone names' },
  { name: 'Known Flavor', pts: '20', note: 'Solid regional recall' },
  { name: 'Uncommon Bite', pts: '40', note: 'Specific and less shared' },
  { name: 'Rare Plate', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Obscure Taste', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Kitchen Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Food Rookie', note: 'Beginner' },
  { name: 'Curious Eater', note: 'Intermediate' },
  { name: 'Market Explorer', note: 'Advanced' },
  { name: 'Regional Chef', note: 'Expert' },
  { name: 'Kitchen Legend', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Japanese noodles',
    body: 'Ramen and udon plus quieter shapes like hiyashi chuka and inaniwa udon.',
  },
  {
    title: 'Korean street food',
    body: 'Tteokbokki favorites and less-named snacks from night markets.',
  },
  {
    title: 'Chinese dumplings',
    body: 'Jiaozi classics through regional wraps and soup buns.',
  },
  {
    title: 'Fermented foods',
    body: 'Kimchi and miso plus deeper pastes and pickles.',
  },
  {
    title: 'Rice dishes & techniques',
    body: 'Bowls, clay-pot rice, stir-fry, velveting, and kitchen craft.',
  },
] as const;

const FAQS = [
  {
    q: 'What is East Asian Food Krillion?',
    a: 'East Asian Food Krillion is a regional rare-answer food challenge on KrillionPro focused on Japanese, Korean, Chinese, and Taiwanese dishes, snacks, ferments, and techniques.',
  },
  {
    q: 'Is East Asian Food Krillion free to play?',
    a: 'Yes. Play free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play East Asian Food Krillion?',
    a: `Begin the dive, read each food prompt, type a valid answer within ${EAF_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final kitchen rank.`,
  },
  {
    q: 'How does food rarity scoring work?',
    a: 'Accepted answers land in bands from Common Bite (10) to Kitchen Legend (100). Rare Plate and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'What cuisines are included?',
    a: 'East Asian traditions — especially Japanese, Korean, Chinese, and Taiwanese food — with prompts about noodles, street snacks, dumplings, ferments, rice dishes, and techniques.',
  },
  {
    q: 'How is this different from Food Krillion?',
    a: 'Food Krillion is a general kitchen pack. East Asian Food Krillion uses its own East Asia–scoped question bank and does not reuse the same prompts.',
  },
  {
    q: 'Are alternate food names accepted?',
    a: 'Yes. Common English names and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'Where can I find more Asian food games?',
    a: 'Browse the Asian Food Krillion hub for live regional challenges and upcoming cuisine packs.',
  },
] as const;

export const EAST_ASIAN_FOOD_FAQ_ITEMS = FAQS;

export default function EastAsianFoodSeoArticle() {
  return (
    <article
      aria-labelledby="eaf-seo-heading"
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
            <li className="text-slate-300">East Asian Food</li>
          </ol>
        </nav>

        <p
          className={`${pixelFont.className} mt-6 text-[8px] uppercase tracking-[0.18em] text-lime-300 sm:text-[9px]`}
        >
          East Asian Food Krillion · Regional rarity
        </p>
        <h2
          id="eaf-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          East Asian Food Krillion — playable guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Seven rounds of East Asian food rarity. Name noodles, street snacks, dumplings, ferments,
          and techniques — uncommon valid answers score more. The interface above is the full game;
          this guide covers scoring, categories, and tips.
        </p>
        <p className="mt-5">
          <a
            href="#east-asian-food-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-lime-300/70 bg-gradient-to-r from-lime-500 to-orange-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is East Asian Food Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A regional <strong className="text-white">rare-answer food challenge</strong> focused
              on East Asian cuisines. Open prompts accept many correct dishes; quieter valid picks
              score higher.
            </p>
            <p>
              It sits under the{' '}
              <Link href="/asian-food-krillion" className="font-semibold text-lime-300 hover:underline">
                Asian Food Krillion
              </Link>{' '}
              hub and uses its own curated bank — not a filter of general Food Krillion.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Begin your East Asian food dive.</li>
            <li>Read the prompt.</li>
            <li>Type a valid dish, snack, ferment, or technique that fits.</li>
            <li>Submit before the timer expires ({EAF_CONFIG.promptSeconds}s).</li>
            <li>See the rarity tier and points.</li>
            <li>Finish all seven rounds for your kitchen rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/eaf-prompt.webp?v=1"
            alt="East Asian Food Krillion prompt with timer, answer field, Pass and Submit"
            caption="Prompt view — question, countdown, answer field, Pass / Submit."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Rarity scoring
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Correctness is checked first against the curated bank (including aliases). Rarity bands
            reward less-shared valid answers:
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
            src="/screenshots/eaf-reveal.webp?v=1"
            alt="East Asian Food Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Prompt themes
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

        <section className="mt-12" aria-labelledby="miss-heading">
          <h3 id="miss-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Misses, passes, and timeouts
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Invalid answers, passes, and timeouts score zero and reset your streak — then you continue
            to the next round.
          </p>
          <ArticleShot
            src="/screenshots/eaf-miss.webp?v=1"
            alt="East Asian Food Krillion miss screen with zero points"
            caption="Miss / pass / timeout — +0, streak reset, continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for rarer answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first dish everyone orders.</li>
            <li>Reach for regional specialties and quieter market snacks.</li>
            <li>Use accepted English names and well-known aliases.</li>
            <li>Make sure the answer actually fits the prompt.</li>
            <li>Protect your streak for bonus points.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Kitchen Legend'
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
            src="/screenshots/eaf-results.webp?v=1"
            alt="East Asian Food Krillion final results with rank and score"
            caption="Results — kitchen rank, score, rundown, Play Again."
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
            Related games
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            <li>
              <Link
                href="/asian-food-krillion"
                className="font-semibold text-lime-300 hover:underline"
              >
                Asian Food Krillion hub
              </Link>
            </li>
            <li>
              <Link
                href="/east-asian-food-or-drink-krillion"
                className="font-semibold text-lime-300 hover:underline"
              >
                East Asian Food or Drink Krillion
              </Link>
            </li>
            <li>
              <Link href="/food-krillion" className="font-semibold text-lime-300 hover:underline">
                Food Krillion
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
