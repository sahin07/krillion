import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { GRIDIRON_CONFIG } from '@/lib/dive/gridiron';

const TIERS = [
  { name: 'Common Play', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Unusual Play', pts: '20', note: 'Solid football recall' },
  { name: 'Rare Play', pts: '40', note: 'Specific and less shared' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Elite Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Gridiron Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Rookie Player', note: 'Beginner' },
  { name: 'Field Explorer', note: 'Learning the game' },
  { name: 'Playmaker', note: 'Good football knowledge' },
  { name: 'All-Star', note: 'Excellent answers' },
  { name: 'Gridiron Legend', note: 'Top rarity performer' },
] as const;

const CATEGORIES = [
  {
    title: 'Teams',
    body: 'Professional American football franchises and city names.',
  },
  {
    title: 'Players and legends',
    body: 'Quarterbacks and other famous names — skip the first GOAT everyone types.',
  },
  {
    title: 'Positions and roles',
    body: 'Offense, defense, and special-teams jobs on the field.',
  },
  {
    title: 'Rules and penalties',
    body: 'Flags, formations, and game situations.',
  },
  {
    title: 'Stadiums, Super Bowl, records',
    body: 'Venues, championship moments, and notable achievements.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Gridiron Krillion?',
    a: 'Gridiron Krillion is an original American football rare-answer game on KrillionPro. You answer seven football prompts with curated correct plays; uncommon accepted answers score more. Fan-made recreational mode — not affiliated with the NFL or any club.',
  },
  {
    q: 'Is Gridiron Krillion free to play?',
    a: 'Yes. Play Gridiron Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Gridiron Krillion?',
    a: `Start the stadium challenge, read each football prompt, type a correct answer within ${GRIDIRON_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final gridiron rank.`,
  },
  {
    q: 'How does gridiron rarity scoring work?',
    a: 'Accepted answers land in bands from Common Play (10) to Gridiron Legend (100). Very Rare and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'What football topics are included?',
    a: 'Teams, players, positions, penalties, stadiums, and Super Bowl / record-style prompts.',
  },
  {
    q: 'Can I play Gridiron Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate football names accepted?',
    a: 'Yes. Common nicknames and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${GRIDIRON_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Is this an official NFL game?',
    a: 'No. Gridiron Krillion is an independent fan-made trivia mode. It is not affiliated with, endorsed by, or connected to the NFL or any team.',
  },
] as const;

export const GRIDIRON_FAQ_ITEMS = FAQS;

export default function GridironSeoArticle() {
  return (
    <article
      aria-labelledby="grd-seo-heading"
      className="border-t border-amber-500/25 bg-[#040a10] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          Gridiron Krillion · Think rarer. Hit harder.
        </p>
        <h2
          id="grd-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Gridiron Krillion — rare-answer stadium guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Think like a football expert. Discover uncommon plays. Earn your champion rank. The
          interface above is the full playable mode — this guide covers scoring, categories, ranks,
          and tips.
        </p>
        <p className={`${bodyFont.className} mt-3 text-sm leading-relaxed text-slate-400`}>
          Fan-made recreational football trivia — not affiliated with the NFL or any club. No
          official logos or uniforms.
        </p>
        <p className="mt-5">
          <a
            href="#grd-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-lime-500 to-blue-900 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Gridiron Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              An American football <strong className="text-white">rare-answer challenge</strong>.
              Players receive open-ended stadium prompts. Multiple answers may be correct.
            </p>
            <p>
              Less common correct plays earn more points. The objective is to complete seven rounds
              with the highest score and gridiron rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Gridiron Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your stadium challenge.</li>
            <li>Read the football prompt.</li>
            <li>Think of a valid football answer that fits.</li>
            <li>Enter your answer before the timer expires ({GRIDIRON_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and gridiron rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/gridiron-prompt.webp?v=1-w"
            alt="Gridiron Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — football question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Gridiron rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted play lands in a rarity band. Only curated correct answers (with aliases)
            score:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#071018]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/gridiron-reveal.webp?v=1-w"
            alt="Gridiron Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore football question categories
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-lime-500/25 bg-[#071018]/80 p-5"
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
            <li>Seven-round stadium challenge</li>
            <li>Teams, players, positions, rules, stadiums, records</li>
            <li>Rare-answer scoring</li>
            <li>Gridiron rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted football names</li>
            <li>Streak bonuses</li>
            <li>Final score and champion ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/gridiron-miss.webp?v=1-w"
            alt="Gridiron Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare football answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first famous team or quarterback everyone names.</li>
            <li>Remember quieter positions, penalties, and stadiums.</li>
            <li>Use accepted nicknames and well-known aliases.</li>
            <li>Make sure your answer actually fits the prompt.</li>
            <li>Protect your streak — consecutive hits add bonus points.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and gridiron ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Gridiron Legend'
                    ? 'border-amber-400/40 bg-amber-500/10'
                    : 'border-white/10 bg-[#071018]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/gridiron-results.webp?v=1-w"
            alt="Gridiron Krillion final results with rank, score, and rundown"
            caption="Final results — gridiron rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#071018]/80 px-5 py-4 open:border-amber-400/30"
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
              <Link href="/nfl-krillion" className="font-semibold text-amber-300 hover:underline">
                NFL Krillion
              </Link>
              {' — '}NFL-facing landing for this same dive
            </li>
            <li>
              <Link href="/soccer-krillion" className="font-semibold text-amber-300 hover:underline">
                Soccer Krillion
              </Link>
              {' — '}soccer / football rare-answer
            </li>
            <li>
              <Link href="/sports-krillion" className="font-semibold text-amber-300 hover:underline">
                Sports Krillion
              </Link>
            </li>
            <li>
              <Link href="/history-krillion" className="font-semibold text-amber-300 hover:underline">
                History Krillion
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
