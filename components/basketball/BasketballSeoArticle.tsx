import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { BASKETBALL_CONFIG } from '@/lib/dive/basketball';

const TIERS = [
  { name: 'Common Shot', pts: '10', note: 'Everyone’s first answer' },
  { name: 'Unusual Shot', pts: '20', note: 'Solid basketball recall' },
  { name: 'Rare Bucket', pts: '40', note: 'Specific and less shared' },
  { name: 'Very Rare', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Elite Discovery', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'Basketball Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'Rookie Player', note: 'Beginner' },
  { name: 'Court Explorer', note: 'Learning the game' },
  { name: 'Playmaker', note: 'Good basketball knowledge' },
  { name: 'All-Conference', note: 'Excellent answers' },
  { name: 'Basketball Legend', note: 'Top rarity performer' },
] as const;

const CATEGORIES = [
  {
    title: 'Positions and roles',
    body: 'Guards, forwards, stretch fours, and quieter court jobs.',
  },
  {
    title: 'WNBA',
    body: 'Teams and stars beyond the men’s league — skip the first headline name.',
  },
  {
    title: 'College and March Madness',
    body: 'Programs, brackets, and tournament language.',
  },
  {
    title: 'Legends and arenas',
    body: 'Players from any era or league, plus famous venues.',
  },
  {
    title: 'Rules and international play',
    body: 'Violations, fouls, FIBA, EuroLeague, and other leagues.',
  },
] as const;

const FAQS = [
  {
    q: 'What is Basketball Krillion?',
    a: 'Basketball Krillion is a broader basketball rare-answer game on KrillionPro — WNBA, college, international, positions, arenas, and rules — not NBA-only. Uncommon accepted answers score more. Fan-made recreational mode — not affiliated with the NBA, WNBA, NCAA, or FIBA.',
  },
  {
    q: 'How is Basketball Krillion different from NBA Krillion?',
    a: 'NBA Krillion is the NBA-flavoured sports pack with Daily / Unlimited modes. Basketball Krillion is a separate classic court challenge that deliberately widens into WNBA, college, and international basketball.',
  },
  {
    q: 'Is Basketball Krillion free to play?',
    a: 'Yes. Play Basketball Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play Basketball Krillion?',
    a: `Start the court challenge, read each basketball prompt, type a correct answer within ${BASKETBALL_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final basketball rank.`,
  },
  {
    q: 'How does basketball rarity scoring work?',
    a: 'Accepted answers land in bands from Common Shot (10) to Basketball Legend (100). Very Rare and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'What basketball topics are included?',
    a: 'Positions, WNBA teams and stars, college / March Madness, legendary players, arenas, rules, and international competitions.',
  },
  {
    q: 'Can I play Basketball Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate basketball names accepted?',
    a: 'Yes. Common nicknames and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${BASKETBALL_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'Is this an official NBA or WNBA game?',
    a: 'No. Basketball Krillion is an independent fan-made trivia mode. It is not affiliated with, endorsed by, or connected to the NBA, WNBA, NCAA, FIBA, or any team.',
  },
] as const;

export const BASKETBALL_FAQ_ITEMS = FAQS;

export default function BasketballSeoArticle() {
  return (
    <article
      aria-labelledby="bbk-seo-heading"
      className="border-t border-orange-500/25 bg-[#05060c] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-orange-300 sm:text-[9px]`}
        >
          Basketball Krillion · Think rarer. Sink harder.
        </p>
        <h2
          id="bbk-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          Basketball Krillion — rare-answer court guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Think beyond the NBA. Discover uncommon shots. Earn your champion rank. The interface
          above is the full playable mode — this guide covers scoring, categories, ranks, and tips.
        </p>
        <p className={`${bodyFont.className} mt-3 text-sm leading-relaxed text-slate-400`}>
          Fan-made recreational basketball trivia — not affiliated with the NBA, WNBA, NCAA, or
          FIBA. No official logos or uniforms.
        </p>
        <p className="mt-5">
          <a
            href="#bbk-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-orange-300/70 bg-gradient-to-r from-orange-500 to-blue-900 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is Basketball Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A broader basketball <strong className="text-white">rare-answer challenge</strong>.
              Players receive open-ended court prompts spanning WNBA, college, international play,
              and more. Multiple answers may be correct.
            </p>
            <p>
              Less common correct shots earn more points. The objective is to complete seven rounds
              with the highest score and basketball rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play Basketball Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your court challenge.</li>
            <li>Read the basketball prompt.</li>
            <li>Think of a valid basketball answer that fits.</li>
            <li>Enter your answer before the timer expires ({BASKETBALL_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and basketball rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/basketball-prompt.webp?v=1-w"
            alt="Basketball Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — basketball question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Basketball rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted shot lands in a rarity band. Only curated correct answers (with aliases)
            score:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#0a0c14]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-orange-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/basketball-reveal.webp?v=1-w"
            alt="Basketball Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore basketball question categories
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-orange-500/25 bg-[#0a0c14]/80 p-5"
              >
                <h4 className={`${displayFont.className} text-base font-bold text-orange-200`}>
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
            <li>Seven-round court challenge</li>
            <li>WNBA, college, legends, arenas, rules, international leagues</li>
            <li>Rare-answer scoring</li>
            <li>Basketball rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted basketball names</li>
            <li>Streak bonuses</li>
            <li>Final score and champion ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/basketball-miss.webp?v=1-w"
            alt="Basketball Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare basketball answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first NBA superstar everyone names.</li>
            <li>Lean into WNBA, college, and international depth.</li>
            <li>Remember quieter positions, arenas, and rule names.</li>
            <li>Use accepted nicknames and well-known aliases.</li>
            <li>Protect your streak — consecutive hits add bonus points.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and basketball ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'Basketball Legend'
                    ? 'border-orange-400/40 bg-orange-500/10'
                    : 'border-white/10 bg-[#0a0c14]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/basketball-results.webp?v=1-w"
            alt="Basketball Krillion final results with rank, score, and rundown"
            caption="Final results — basketball rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#0a0c14]/80 px-5 py-4 open:border-orange-400/30"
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
              <Link href="/nba-krillion" className="font-semibold text-orange-300 hover:underline">
                NBA Krillion
              </Link>
              {' — '}NBA-flavoured sports pack
            </li>
            <li>
              <Link href="/sports-krillion" className="font-semibold text-orange-300 hover:underline">
                Sports Krillion
              </Link>
              {' — '}sports games hub
            </li>
            <li>
              <Link href="/soccer-krillion" className="font-semibold text-orange-300 hover:underline">
                Soccer Krillion
              </Link>
            </li>
            <li>
              <Link href="/gridiron-krillion" className="font-semibold text-orange-300 hover:underline">
                Gridiron Krillion
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-orange-300 hover:underline">
                All games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
