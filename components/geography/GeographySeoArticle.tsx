import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { GEOGRAPHY_CONFIG } from '@/lib/dive/geography';

const TIERS = [
  { name: 'Common Place', pts: '10', note: 'Atlas favorite' },
  { name: 'Known Landmark', pts: '20', note: 'Solid classroom recall' },
  { name: 'Uncommon Place', pts: '40', note: 'Specific and less shared' },
  { name: 'Rare Destination', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Obscure Locale', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Geography Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Geography Rookie', note: 'Beginner' },
  { name: 'Curious Traveler', note: 'Intermediate' },
  { name: 'Atlas Explorer', note: 'Advanced' },
  { name: 'Master Cartographer', note: 'Expert' },
  { name: 'Geography Legend', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Countries',
    body: 'Landlocked nations, border quirks, and less-named countries.',
  },
  {
    title: 'Capitals',
    body: 'Capitals that are not the largest city — and quieter seats of government.',
  },
  {
    title: 'Rivers',
    body: 'Major rivers and the ones that rarely show up first on a map quiz.',
  },
  {
    title: 'Islands and archipelagos',
    body: 'Famous islands plus remote rocks and polar outposts.',
  },
  {
    title: 'Mountains, landmarks, waters',
    body: 'Peaks, natural wonders, seas, and gulfs across the atlas.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Geography Krillion?',
    a: 'Geography Krillion is an original places-themed rare-answer game on KrillionPro. You answer seven geography prompts with curated correct places; uncommon accepted answers score more.',
  },
  {
    q: 'Is Geography Krillion free to play?',
    a: 'Yes. Play Geography Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Geography Krillion?',
    a: `Start your expedition, read each place prompt, type a geographically correct answer within ${GEOGRAPHY_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final geography rank.`,
  },
  {
    q: 'How does geography rarity scoring work?',
    a: 'Accepted answers land in bands from Common Place (10) to Geography Legend (100). Rare Destination and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Rarity is separate from correctness — wrong answers never score.',
  },
  {
    q: 'What geography topics are included?',
    a: 'Countries, capitals, rivers, islands, mountains, landmarks, and bodies of water — each dive mixes categories across seven rounds.',
  },
  {
    q: 'Can I play Geography Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate place names accepted?',
    a: 'Yes. Common English names, exonyms, and recognized aliases are accepted when they match the curated bank for that prompt. Related but different places still miss.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${GEOGRAPHY_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How can I earn the highest score?',
    a: 'Think beyond the first map label, aim for Obscure Locale and Geography Legend hits, and protect your streak.',
  },
] as const;

export const GEOGRAPHY_FAQ_ITEMS = FAQS;

export default function GeographySeoArticle() {
  return (
    <article
      aria-labelledby="geo-seo-heading"
      className="border-t border-teal-500/25 bg-[#050c12] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-teal-300 sm:text-[9px]`}
        >
          Geography Krillion · Think rarer. Go farther.
        </p>
        <h2
          id="geo-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Geography Krillion — rare-answer atlas guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Test your place knowledge. Discover uncommon destinations. Earn your cartographer rank. The
          interface above is the full playable mode — this guide covers scoring, categories, ranks,
          and tips.
        </p>
        <p className="mt-5">
          <a
            href="#geo-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-teal-300/70 bg-gradient-to-r from-teal-500 to-cyan-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Geography Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A places knowledge and <strong className="text-white">rare-answer challenge</strong>.
              Players receive open-ended geography questions. Multiple answers may be correct.
            </p>
            <p>
              Less common correct places earn more points. The objective is to complete seven rounds
              with the highest score and geography rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Geography Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your atlas expedition.</li>
            <li>Read the geography prompt.</li>
            <li>Think of a geographically correct place.</li>
            <li>Enter your answer before the timer expires ({GEOGRAPHY_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and geography rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/geography-prompt.webp?v=1-w"
            alt="Geography Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — place question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Geography rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted place lands in a rarity band. Only curated geographically correct answers
            (with aliases) score — obscure-sounding names that are wrong still earn zero:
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
            src="/screenshots/geography-reveal.webp?v=1-w"
            alt="Geography Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore geography question categories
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
            <li>Seven-round geography challenge</li>
            <li>Multiple place categories</li>
            <li>Rare-answer scoring</li>
            <li>Geography rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted place names</li>
            <li>Streak bonuses</li>
            <li>Final score and achievement ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/geography-miss.webp?v=1-w"
            alt="Geography Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare geography answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first place everyone names.</li>
            <li>Remember smaller countries, remote islands, and quieter capitals.</li>
            <li>Mix continents — do not stay on one map panel.</li>
            <li>Use accepted English names and well-known exonyms.</li>
            <li>Make sure your answer actually fits the prompt category.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and geography ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Geography Legend'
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
            src="/screenshots/geography-results.webp?v=1-w"
            alt="Geography Krillion final results with rank, score, and rundown"
            caption="Final results — geography rank, score, prompt rundown, and Play Again."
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
              <Link href="/countries-krillion" className="font-semibold text-teal-300 hover:underline">
                Countries Krillion
              </Link>
              {' — '}countries-only rare-answer sister mode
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
              <Link href="/krillion-animal" className="font-semibold text-teal-300 hover:underline">
                Animal Krillion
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
