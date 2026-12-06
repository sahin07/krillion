import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { SPACE_CONFIG } from '@/lib/dive/space';

const TIERS = [
  { name: 'Common Signal', pts: '10', note: 'First orbit everyone names' },
  { name: 'Known Orbit', pts: '20', note: 'Solid classroom recall' },
  { name: 'Uncommon Signal', pts: '40', note: 'Specific and less shared' },
  { name: 'Deep Space Find', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Obscure Contact', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Space Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Space Rookie', note: 'Beginner' },
  { name: 'Curious Cadet', note: 'Intermediate' },
  { name: 'Mission Pilot', note: 'Advanced' },
  { name: 'Orbital Navigator', note: 'Expert' },
  { name: 'Space Legend', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Planets and moons',
    body: 'Solar-system worlds and the quieter moons beyond the first answer.',
  },
  {
    title: 'Probes and spacecraft',
    body: 'Rovers, orbiters, and deep-space probes from Voyager to rarer missions.',
  },
  {
    title: 'Galaxies and nebulae',
    body: 'Deep-space objects — skip the Milky Way when you can go farther.',
  },
  {
    title: 'Rockets and agencies',
    body: 'Launch vehicles and space agencies across the world.',
  },
  {
    title: 'Stations and missions',
    body: 'Crewed habitats, historic flights, and lesser-named programs.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Space Krillion?',
    a: 'Space Krillion is an original space-themed rare-answer game on KrillionPro. You answer seven space prompts with curated correct signals; uncommon accepted answers score more. It focuses on missions, probes, rockets, and deep-space objects — distinct from Science Krillion’s broader STEM mix.',
  },
  {
    q: 'How is Space Krillion different from Science Krillion?',
    a: 'Science Krillion covers physics, chemistry, biology, and general STEM discoveries. Space Krillion stays in orbital and deep-space territory: planets, moons, probes, rockets, stations, galaxies, and stars.',
  },
  {
    q: 'Is Space Krillion free to play?',
    a: 'Yes. Play Space Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Space Krillion?',
    a: `Start your mission, read each space prompt, type a correct answer within ${SPACE_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final space rank.`,
  },
  {
    q: 'How does space rarity scoring work?',
    a: 'Accepted answers land in bands from Common Signal (10) to Space Legend (100). Deep Space Find and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'Can I play Space Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate space names accepted?',
    a: 'Yes. Common mission names, abbreviations, and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${SPACE_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How can I earn the highest score?',
    a: 'Skip the first orbit everyone names, aim for Obscure Contact and Space Legend hits, and protect your streak.',
  },
] as const;

export const SPACE_FAQ_ITEMS = FAQS;

export default function SpaceSeoArticle() {
  return (
    <article
      aria-labelledby="spc-seo-heading"
      className="border-t border-violet-500/25 bg-[#02030f] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-violet-300 sm:text-[9px]`}
        >
          Space Krillion · Think rarer. Go farther out.
        </p>
        <h2
          id="spc-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Space Krillion — rare-answer mission guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Test your space knowledge. Discover uncommon signals. Earn your navigator rank. The
          interface above is the full playable mode — this guide covers scoring, categories, ranks,
          and tips.
        </p>
        <p className="mt-5">
          <a
            href="#spc-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-violet-300/70 bg-gradient-to-r from-violet-500 to-indigo-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Space Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A space knowledge and <strong className="text-white">rare-answer challenge</strong>.
              Players receive open-ended mission prompts. Multiple answers may be correct.
            </p>
            <p>
              Less common correct signals earn more points. The objective is to complete seven rounds
              with the highest score and space rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Space Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your orbital expedition.</li>
            <li>Read the space prompt.</li>
            <li>Think of a correct space answer that fits.</li>
            <li>Enter your answer before the timer expires ({SPACE_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and space rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/space-prompt.webp?v=1-w"
            alt="Space Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — space question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Space rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted signal lands in a rarity band. Only curated correct answers (with aliases)
            score:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#05061a]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/space-reveal.webp?v=1-w"
            alt="Space Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore space question categories
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-violet-500/25 bg-[#05061a]/80 p-5"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-violet-200`}>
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
            <li>Seven-round space challenge</li>
            <li>Planets, probes, moons, galaxies, rockets, stations</li>
            <li>Rare-answer scoring</li>
            <li>Space rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted mission names</li>
            <li>Streak bonuses</li>
            <li>Final score and achievement ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/space-miss.webp?v=1-w"
            alt="Space Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare space answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first planet or mission everyone names.</li>
            <li>Remember quieter moons, probes, and agencies.</li>
            <li>Use accepted abbreviations (ISS, ESA, JAXA) when they fit.</li>
            <li>Stay in space territory — chemistry and biology belong on Science Krillion.</li>
            <li>Make sure your answer actually fits the prompt.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and space ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Space Legend'
                    ? 'border-violet-400/40 bg-violet-500/10'
                    : 'border-white/10 bg-[#05061a]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/space-results.webp?v=1-w"
            alt="Space Krillion final results with rank, score, and rundown"
            caption="Final results — space rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#05061a]/80 px-5 py-4 open:border-violet-400/30"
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
              <Link href="/science-krillion" className="font-semibold text-violet-300 hover:underline">
                Science Krillion
              </Link>
            </li>
            <li>
              <Link href="/farflung" className="font-semibold text-violet-300 hover:underline">
                Farflung
              </Link>
            </li>
            <li>
              <Link href="/cosmillion" className="font-semibold text-violet-300 hover:underline">
                Cosmillion
              </Link>
            </li>
            <li>
              <Link href="/geography-krillion" className="font-semibold text-violet-300 hover:underline">
                Geography Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-categories" className="font-semibold text-violet-300 hover:underline">
                Krillion Categories
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-violet-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
