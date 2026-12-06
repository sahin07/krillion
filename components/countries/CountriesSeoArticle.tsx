import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { COUNTRIES_CONFIG } from '@/lib/dive/countries';

const TIERS = [
  { name: 'Common Country', pts: '10', note: 'Flag everyone knows' },
  { name: 'Known Nation', pts: '20', note: 'Solid classroom recall' },
  { name: 'Uncommon Country', pts: '40', note: 'Specific and less shared' },
  { name: 'Rare Nation', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Obscure Country', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Countries Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Countries Rookie', note: 'Beginner' },
  { name: 'Curious Traveler', note: 'Intermediate' },
  { name: 'Atlas Envoy', note: 'Advanced' },
  { name: 'World Diplomat', note: 'Expert' },
  { name: 'Countries Legend', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'By continent',
    body: 'African, Asian, South American, and other regional country prompts.',
  },
  {
    title: 'By letter',
    body: 'Countries that start with a given letter — skip the first S everyone names.',
  },
  {
    title: 'Borders and neighbors',
    body: 'Who shares a land border — including overseas quirks when they count.',
  },
  {
    title: 'Island nations',
    body: 'Island countries from well-known archipelagos to tiny Pacific states.',
  },
  {
    title: 'Microstates',
    body: 'The smallest sovereign countries on the map.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Countries Krillion?',
    a: 'Countries Krillion is an original countries-only rare-answer game on KrillionPro. You answer seven country prompts with curated correct nations; uncommon accepted answers score more. Capitals, rivers, and landmarks belong on Geography Krillion instead.',
  },
  {
    q: 'How is Countries Krillion different from Geography Krillion?',
    a: 'Countries Krillion only accepts country answers. Geography Krillion mixes countries with capitals, rivers, islands, mountains, landmarks, and bodies of water.',
  },
  {
    q: 'Is Countries Krillion free to play?',
    a: 'Yes. Play Countries Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Countries Krillion?',
    a: `Start your flag run, read each country prompt, type a correct country within ${COUNTRIES_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final countries rank.`,
  },
  {
    q: 'How does countries rarity scoring work?',
    a: 'Accepted answers land in bands from Common Country (10) to Countries Legend (100). Rare Nation and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong countries never score.',
  },
  {
    q: 'Can I play Countries Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate country names accepted?',
    a: 'Yes. Common English names, official short forms, and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${COUNTRIES_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How can I earn the highest score?',
    a: 'Skip the first flag everyone names, aim for Obscure Country and Countries Legend hits, and protect your streak.',
  },
] as const;

export const COUNTRIES_FAQ_ITEMS = FAQS;

export default function CountriesSeoArticle() {
  return (
    <article
      aria-labelledby="cty-seo-heading"
      className="border-t border-teal-500/25 bg-[#050c12] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-teal-300 sm:text-[9px]`}
        >
          Countries Krillion · Think rarer. Fly more flags.
        </p>
        <h2
          id="cty-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Countries Krillion — rare-answer nations guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Test your country knowledge. Discover uncommon nations. Earn your diplomat rank. The
          interface above is the full playable mode — this guide covers scoring, categories, ranks,
          and tips.
        </p>
        <p className="mt-5">
          <a
            href="#cty-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-teal-300/70 bg-gradient-to-r from-teal-500 to-cyan-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Countries Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A countries-only <strong className="text-white">rare-answer challenge</strong>. Players
              receive open-ended country questions. Multiple nations may be correct.
            </p>
            <p>
              Less common correct countries earn more points. Capitals, rivers, and landmarks are out
              of scope here — try{' '}
              <Link href="/geography-krillion" className="font-semibold text-teal-300 hover:underline">
                Geography Krillion
              </Link>{' '}
              for the full atlas mix.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Countries Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your flag expedition.</li>
            <li>Read the country prompt.</li>
            <li>Think of a correct country that fits.</li>
            <li>Enter your answer before the timer expires ({COUNTRIES_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and countries rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/countries-prompt.webp?v=1-w"
            alt="Countries Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — country question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Countries rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted nation lands in a rarity band. Only curated correct countries (with
            aliases) score:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#0a1620]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/countries-reveal.webp?v=1-w"
            alt="Countries Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore country question categories
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-teal-500/25 bg-[#0a1620]/80 p-5"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-teal-200`}>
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
            <li>Seven-round countries-only challenge</li>
            <li>Continent, letter, border, island, and microstate prompts</li>
            <li>Rare-answer scoring</li>
            <li>Shared cartography HUD with Geography Krillion</li>
            <li>Countdown timer</li>
            <li>Alternate accepted country names</li>
            <li>Streak bonuses</li>
            <li>Final score and achievement ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/countries-miss.webp?v=1-w"
            alt="Countries Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare country answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first flag everyone names.</li>
            <li>Remember microstates and smaller island nations.</li>
            <li>For border prompts, consider overseas departments when they count as France.</li>
            <li>Use accepted English names and well-known aliases.</li>
            <li>Make sure your answer is a country that fits the prompt.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and countries ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Countries Legend'
                    ? 'border-teal-400/40 bg-teal-500/10'
                    : 'border-white/10 bg-[#0a1620]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/countries-results.webp?v=1-w"
            alt="Countries Krillion final results with rank, score, and rundown"
            caption="Final results — countries rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#0a1620]/80 px-5 py-4 open:border-teal-400/30"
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
              <Link href="/geography-krillion" className="font-semibold text-teal-300 hover:underline">
                Geography Krillion
              </Link>
            </li>
            <li>
              <Link href="/" className="font-semibold text-teal-300 hover:underline">
                Krillion
              </Link>
            </li>
            <li>
              <Link href="/science-krillion" className="font-semibold text-teal-300 hover:underline">
                Science Krillion
              </Link>
            </li>
            <li>
              <Link href="/farflung" className="font-semibold text-teal-300 hover:underline">
                Farflung
              </Link>
            </li>
            <li>
              <Link href="/one-in-a-krillion" className="font-semibold text-teal-300 hover:underline">
                One in a Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-categories" className="font-semibold text-teal-300 hover:underline">
                Krillion Categories
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-teal-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
