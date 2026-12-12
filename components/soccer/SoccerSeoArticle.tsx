import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { SOCCER_CONFIG } from '@/lib/dive/soccer';

const TIERS = [
  { name: 'Common Kick', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Unusual Kick', pts: '20', note: 'Solid football recall' },
  { name: 'Rare Strike', pts: '40', note: 'Specific and less shared' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Elite Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Soccer Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Rookie Player', note: 'Beginner' },
  { name: 'Pitch Explorer', note: 'Learning the game' },
  { name: 'Playmaker', note: 'Good football knowledge' },
  { name: 'International Star', note: 'Excellent answers' },
  { name: 'Soccer Legend', note: 'Top rarity performer' },
] as const;

const CATEGORIES = [
  {
    title: 'Clubs',
    body: 'Famous football clubs across Europe and beyond — skip the first mega brand.',
  },
  {
    title: 'Players and legends',
    body: 'Modern stars and historic greats — the obvious GOAT is rarely the rarest hit.',
  },
  {
    title: 'Positions and roles',
    body: 'Keepers, wing-backs, false nines, and quieter pitch jobs.',
  },
  {
    title: 'Competitions and trophies',
    body: 'World Cup, continental cups, domestic cups, and individual awards.',
  },
  {
    title: 'Stadiums, tactics, rules',
    body: 'Venues, formations, styles of play, and referee language.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Soccer Krillion?',
    a: 'Soccer Krillion is an original soccer / football rare-answer game on KrillionPro. You answer seven pitch prompts with curated correct kicks; uncommon accepted answers score more. Fan-made recreational mode — not affiliated with FIFA, UEFA, or any club.',
  },
  {
    q: 'Is Soccer Krillion free to play?',
    a: 'Yes. Play Soccer Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Soccer Krillion?',
    a: `Start the pitch challenge, read each football prompt, type a correct answer within ${SOCCER_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final soccer rank.`,
  },
  {
    q: 'How does soccer rarity scoring work?',
    a: 'Accepted answers land in bands from Common Kick (10) to Soccer Legend (100). Very Rare and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'What football topics are included?',
    a: 'Clubs, legendary players, positions, competitions, stadiums, tactics, and rules / referee calls.',
  },
  {
    q: 'Can I play Soccer Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate football names accepted?',
    a: 'Yes. Common nicknames and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${SOCCER_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Is this an official FIFA or league game?',
    a: 'No. Soccer Krillion is an independent fan-made trivia mode. It is not affiliated with, endorsed by, or connected to FIFA, UEFA, or any club or league.',
  },
] as const;

export const SOCCER_FAQ_ITEMS = FAQS;

export default function SoccerSeoArticle() {
  return (
    <article
      aria-labelledby="soc-seo-heading"
      className="border-t border-emerald-500/25 bg-[#030a08] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-emerald-300 sm:text-[9px]`}
        >
          Soccer Krillion · Think rarer. Strike harder.
        </p>
        <h2
          id="soc-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Soccer Krillion — rare-answer pitch guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Think like a football expert. Discover uncommon kicks. Earn your champion rank. The
          interface above is the full playable mode — this guide covers scoring, categories, ranks,
          and tips.
        </p>
        <p className={`${bodyFont.className} mt-3 text-sm leading-relaxed text-slate-400`}>
          Fan-made recreational soccer trivia — not affiliated with FIFA, UEFA, or any club. No
          official logos or kits.
        </p>
        <p className="mt-5">
          <a
            href="#soc-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-emerald-300/70 bg-gradient-to-r from-emerald-500 to-cyan-900 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Soccer Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A soccer / football <strong className="text-white">rare-answer challenge</strong>.
              Players receive open-ended pitch prompts. Multiple answers may be correct.
            </p>
            <p>
              Less common correct kicks earn more points. The objective is to complete seven rounds
              with the highest score and soccer rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Soccer Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your pitch challenge.</li>
            <li>Read the football prompt.</li>
            <li>Think of a valid soccer answer that fits.</li>
            <li>Enter your answer before the timer expires ({SOCCER_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and soccer rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/soccer-prompt.webp?v=1-w"
            alt="Soccer Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — football question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Soccer rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted kick lands in a rarity band. Only curated correct answers (with aliases)
            score:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#06140f]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-emerald-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/soccer-reveal.webp?v=1-w"
            alt="Soccer Krillion reveal showing rarity tier and points"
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
                className="rounded-2xl border border-emerald-500/25 bg-[#06140f]/80 p-5"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-emerald-200`}>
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
            <li>Seven-round pitch challenge</li>
            <li>Clubs, players, positions, competitions, stadiums, tactics, rules</li>
            <li>Rare-answer scoring</li>
            <li>Soccer rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted football names</li>
            <li>Streak bonuses</li>
            <li>Final score and champion ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/soccer-miss.webp?v=1-w"
            alt="Soccer Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare soccer answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first famous club or superstar everyone names.</li>
            <li>Remember quieter positions, cups, stadiums, and tactics.</li>
            <li>Use accepted nicknames and well-known aliases.</li>
            <li>Make sure your answer actually fits the prompt.</li>
            <li>Protect your streak — consecutive hits add bonus points.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and soccer ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Soccer Legend'
                    ? 'border-emerald-400/40 bg-emerald-500/10'
                    : 'border-white/10 bg-[#06140f]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/soccer-results.webp?v=1-w"
            alt="Soccer Krillion final results with rank, score, and rundown"
            caption="Final results — soccer rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#06140f]/80 px-5 py-4 open:border-emerald-400/30"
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
              <Link href="/sports-krillion" className="font-semibold text-emerald-300 hover:underline">
                Sports Krillion
              </Link>
              {' — '}sports games hub
            </li>
            <li>
              <Link href="/la-liga-krillion" className="font-semibold text-emerald-300 hover:underline">
                La Liga Krillion
              </Link>
              {' — '}La Liga–facing landing for this same soccer dive
            </li>
            <li>
              <Link
                href="/premier-league-krillion"
                className="font-semibold text-emerald-300 hover:underline"
              >
                Premier League Krillion
              </Link>
              {' — '}PL-flavoured rarity pack
            </li>
            <li>
              <Link
                href="/champions-league-krillion"
                className="font-semibold text-emerald-300 hover:underline"
              >
                Champions League Krillion
              </Link>
              {' — '}European Cup / UCL rarity pack
            </li>
            <li>
              <Link href="/gridiron-krillion" className="font-semibold text-emerald-300 hover:underline">
                Gridiron Krillion
              </Link>
              {' — '}American football rare-answer
            </li>
            <li>
              <Link href="/basketball-krillion" className="font-semibold text-emerald-300 hover:underline">
                Basketball Krillion
              </Link>
              {' — '}WNBA / college / international
            </li>
            <li>
              <Link href="/nba-krillion" className="font-semibold text-emerald-300 hover:underline">
                NBA Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-categories" className="font-semibold text-emerald-300 hover:underline">
                Krillion Categories
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-emerald-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
