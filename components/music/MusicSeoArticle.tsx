import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { MUSIC_CONFIG } from '@/lib/dive/music';

const TIERS = [
  { name: 'Common Note', pts: '10', note: 'Chart favorite' },
  { name: 'Known Track', pts: '20', note: 'Solid classroom recall' },
  { name: 'Uncommon Note', pts: '40', note: 'Specific and less shared' },
  { name: 'Rare Groove', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Obscure Phrase', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Music Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Music Rookie', note: 'Beginner' },
  { name: 'Curious Listener', note: 'Intermediate' },
  { name: 'Session Player', note: 'Advanced' },
  { name: 'Studio Virtuoso', note: 'Expert' },
  { name: 'Music Legend', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Instruments',
    body: 'Everyday instruments and quieter ones from folk and early music.',
  },
  {
    title: 'Genres and styles',
    body: 'From jazz and rock to highlife, krautrock, and juke.',
  },
  {
    title: 'Composers and artists',
    body: 'Canonical names plus less-charted composers and performers.',
  },
  {
    title: 'Theory and forms',
    body: 'Chords, cadences, fugues, passacaglias, and deeper analysis terms.',
  },
  {
    title: 'Recording and tech',
    body: 'Mics, synths, samplers, tape delay, and rare electronic instruments.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Music Krillion?',
    a: 'Music Krillion is an original music-themed rare-answer game on KrillionPro. You answer seven conservatory prompts with curated correct notes; uncommon accepted answers score more.',
  },
  {
    q: 'Is Music Krillion free to play?',
    a: 'Yes. Play Music Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Music Krillion?',
    a: `Start the set, read each music prompt, type a correct answer within ${MUSIC_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final music rank.`,
  },
  {
    q: 'How does music rarity scoring work?',
    a: 'Accepted answers land in bands from Common Note (10) to Music Legend (100). Rare Groove and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'What music topics are included?',
    a: 'Instruments, genres, composers, artists, theory terms, song forms, and recording tech.',
  },
  {
    q: 'Can I play Music Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate music names accepted?',
    a: 'Yes. Common English names and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${MUSIC_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How can I earn the highest score?',
    a: 'Skip the first chart answer, aim for Obscure Phrase and Music Legend hits, and protect your streak.',
  },
] as const;

export const MUSIC_FAQ_ITEMS = FAQS;

export default function MusicSeoArticle() {
  return (
    <article
      aria-labelledby="mus-seo-heading"
      className="border-t border-violet-500/25 bg-[#08040c] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-violet-300 sm:text-[9px]`}
        >
          Music Krillion · Think rarer. Play deeper.
        </p>
        <h2
          id="mus-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Music Krillion — rare-answer conservatory guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Test your music knowledge. Discover uncommon grooves. Earn your virtuoso rank. The
          interface above is the full playable mode — this guide covers scoring, categories, ranks,
          and tips.
        </p>
        <p className="mt-5">
          <a
            href="#mus-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-violet-300/70 bg-gradient-to-r from-violet-500 to-indigo-900 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Music Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A music knowledge and <strong className="text-white">rare-answer challenge</strong>.
              Players receive open-ended conservatory prompts. Multiple answers may be correct.
            </p>
            <p>
              Less common correct notes earn more points. The objective is to complete seven rounds
              with the highest score and music rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Music Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your conservatory set.</li>
            <li>Read the music prompt.</li>
            <li>Think of a musically correct answer that fits.</li>
            <li>Enter your answer before the timer expires ({MUSIC_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and music rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/music-prompt.webp?v=1-w"
            alt="Music Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — music question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Music rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted note lands in a rarity band. Only curated correct answers (with aliases)
            score:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#120816]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/music-reveal.webp?v=1-w"
            alt="Music Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore music question categories
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-violet-500/25 bg-[#120816]/80 p-5"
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
            <li>Seven-round music challenge</li>
            <li>Instruments, genres, composers, theory, artists, tech</li>
            <li>Rare-answer scoring</li>
            <li>Music rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted music names</li>
            <li>Streak bonuses</li>
            <li>Final score and achievement ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/music-miss.webp?v=1-w"
            alt="Music Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare music answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first chart answer everyone names.</li>
            <li>Remember quieter instruments, genres, and composers.</li>
            <li>Use accepted English names and well-known aliases.</li>
            <li>Make sure your answer actually fits the prompt.</li>
            <li>Protect your streak — consecutive hits add bonus points.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and music ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Music Legend'
                    ? 'border-violet-400/40 bg-violet-500/10'
                    : 'border-white/10 bg-[#120816]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/music-results.webp?v=1-w"
            alt="Music Krillion final results with rank, score, and rundown"
            caption="Final results — music rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#120816]/80 px-5 py-4 open:border-violet-400/30"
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
              <Link href="/history-krillion" className="font-semibold text-violet-300 hover:underline">
                History Krillion
              </Link>
            </li>
            <li>
              <Link href="/wordplay-krillion" className="font-semibold text-violet-300 hover:underline">
                Wordplay Krillion
              </Link>
            </li>
            <li>
              <Link href="/movies-krillion" className="font-semibold text-violet-300 hover:underline">
                Movies Krillion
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
