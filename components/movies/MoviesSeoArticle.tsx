import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { MOVIES_CONFIG } from '@/lib/dive/movies';

const TIERS = [
  { name: 'Common Cut', pts: '10', note: 'Blockbuster first answer' },
  { name: 'Known Reel', pts: '20', note: 'Solid classroom recall' },
  { name: 'Uncommon Cut', pts: '40', note: 'Specific and less shared' },
  { name: 'Rare Screening', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Obscure Frame', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Movies Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Movies Rookie', note: 'Beginner' },
  { name: 'Curious Usher', note: 'Intermediate' },
  { name: 'Night Projectionist', note: 'Advanced' },
  { name: 'Master Cinéaste', note: 'Expert' },
  { name: 'Movies Legend', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Directors and performers',
    body: 'Famous names and the quieter auteurs and actors cinephiles chase.',
  },
  {
    title: 'Landmark films',
    body: 'Classics and festival landmarks beyond the first poster everyone names.',
  },
  {
    title: 'Genres and styles',
    body: 'From horror and noir to giallo, mumblecore, and cinéma vérité.',
  },
  {
    title: 'Festivals, awards, studios',
    body: 'Oscars, Palme d’Or, Berlinale, Locarno, and indie labels.',
  },
  {
    title: 'Craft and sound',
    body: 'Camera moves, edits, foley, ADR, and other projection-booth craft.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Movies Krillion?',
    a: 'Movies Krillion is an original film-themed rare-answer game on KrillionPro. You answer seven cinema prompts with curated correct cuts; uncommon accepted answers score more.',
  },
  {
    q: 'Is Movies Krillion free to play?',
    a: 'Yes. Play Movies Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Movies Krillion?',
    a: `Start the screening, read each film prompt, type a correct answer within ${MOVIES_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final movies rank.`,
  },
  {
    q: 'How does movies rarity scoring work?',
    a: 'Accepted answers land in bands from Common Cut (10) to Movies Legend (100). Rare Screening and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'What movie topics are included?',
    a: 'Directors, landmark films, genres, actors, festivals and awards, plus film craft and sound terminology.',
  },
  {
    q: 'Can I play Movies Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate film titles accepted?',
    a: 'Yes. Common English titles, widely used aliases, and recognized abbreviations are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${MOVIES_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How can I earn the highest score?',
    a: 'Skip the first blockbuster answer, aim for Obscure Frame and Movies Legend hits, and protect your streak.',
  },
] as const;

export const MOVIES_FAQ_ITEMS = FAQS;

export default function MoviesSeoArticle() {
  return (
    <article
      aria-labelledby="mov-seo-heading"
      className="border-t border-amber-500/25 bg-[#0a0405] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          Movies Krillion · Think rarer. Roll deeper.
        </p>
        <h2
          id="mov-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Movies Krillion — rare-answer cinema guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Test your film knowledge. Discover uncommon cuts. Earn your cinéaste rank. The interface
          above is the full playable mode — this guide covers scoring, categories, ranks, and tips.
        </p>
        <p className="mt-5">
          <a
            href="#mov-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-amber-500 to-rose-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Movies Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A cinema knowledge and <strong className="text-white">rare-answer challenge</strong>.
              Players receive open-ended film prompts. Multiple answers may be correct.
            </p>
            <p>
              Less common correct cuts earn more points. The objective is to complete seven rounds
              with the highest score and movies rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Movies Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your projection night.</li>
            <li>Read the film prompt.</li>
            <li>Think of a correct cinema answer that fits.</li>
            <li>Enter your answer before the timer expires ({MOVIES_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and movies rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/movies-prompt.webp?v=1-w"
            alt="Movies Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — film question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Movies rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted cut lands in a rarity band. Only curated correct answers (with aliases)
            score:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#14080a]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/movies-reveal.webp?v=1-w"
            alt="Movies Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore movie question categories
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-amber-500/25 bg-[#14080a]/80 p-5"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-amber-200`}>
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
            <li>Seven-round cinema challenge</li>
            <li>Directors, films, genres, craft, festivals</li>
            <li>Rare-answer scoring</li>
            <li>Movies rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted titles and terms</li>
            <li>Streak bonuses</li>
            <li>Final score and achievement ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/movies-miss.webp?v=1-w"
            alt="Movies Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare movie answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first blockbuster everyone names.</li>
            <li>Remember quieter directors, festivals, and craft terms.</li>
            <li>Use accepted English titles and well-known aliases.</li>
            <li>Make sure your answer actually fits the prompt.</li>
            <li>Protect your streak — consecutive hits add bonus points.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and movies ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Movies Legend'
                    ? 'border-amber-400/40 bg-amber-500/10'
                    : 'border-white/10 bg-[#14080a]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/movies-results.webp?v=1-w"
            alt="Movies Krillion final results with rank, score, and rundown"
            caption="Final results — movies rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#14080a]/80 px-5 py-4 open:border-amber-400/30"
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
              <Link href="/space-krillion" className="font-semibold text-amber-300 hover:underline">
                Space Krillion
              </Link>
            </li>
            <li>
              <Link href="/wordplay-krillion" className="font-semibold text-amber-300 hover:underline">
                Wordplay Krillion
              </Link>
            </li>
            <li>
              <Link href="/stranger-things-krillion" className="font-semibold text-amber-300 hover:underline">
                Stranger Things Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-categories" className="font-semibold text-amber-300 hover:underline">
                Krillion Categories
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-amber-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
