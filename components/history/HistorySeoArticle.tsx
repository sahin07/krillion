import Link from 'next/link';
import ArticleShot from '@/components/seo/ArticleShot';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';
import { HISTORY_CONFIG } from '@/lib/dive/history';

const TIERS = [
  { name: 'Common Chronicle', pts: '10', note: 'Textbook favorite' },
  { name: 'Known Era', pts: '20', note: 'Solid classroom recall' },
  { name: 'Uncommon Chronicle', pts: '40', note: 'Specific and less shared' },
  { name: 'Rare Archive', pts: '60', note: 'Uncommon · +10 rare bonus' },
  { name: 'Obscure Record', pts: '80', note: 'Niche · +15 rare bonus' },
  { name: 'History Legend', pts: '100', note: 'Almost nobody else · +20 rare bonus' },
] as const;

const RANKS = [
  { name: 'History Rookie', note: 'Beginner' },
  { name: 'Curious Scribe', note: 'Intermediate' },
  { name: 'Field Chronicler', note: 'Advanced' },
  { name: 'Master Archivist', note: 'Expert' },
  { name: 'History Legend', note: 'Highest rank' },
] as const;

const CATEGORIES = [
  {
    title: 'Empires and kingdoms',
    body: 'Famous realms and quieter polities across continents.',
  },
  {
    title: 'Battles and wars',
    body: 'Landmark conflicts plus lesser-taught turning points.',
  },
  {
    title: 'Historical figures',
    body: 'Rulers, reformers, and names beyond the first biography.',
  },
  {
    title: 'Civilizations and eras',
    body: 'Cultures, dynasties, and periods from Sumer to Joseon.',
  },
  {
    title: 'Documents, inventions, sites',
    body: 'Codes, treaties, alphabets, and cities that shaped history.',
  },
] as const;

const FAQS = [
  {
    q: 'What is History Krillion?',
    a: 'History Krillion is an original history-themed rare-answer game on KrillionPro. You answer seven chronicle prompts with curated correct answers; uncommon accepted answers score more.',
  },
  {
    q: 'Is History Krillion free to play?',
    a: 'Yes. Play History Krillion free in your browser on KrillionPro — no download required.',
  },
  {
    q: 'How do you play History Krillion?',
    a: `Start your chronicle dive, read each history prompt, type a correct answer within ${HISTORY_CONFIG.promptSeconds} seconds, and Submit. Complete seven rounds for your final history rank.`,
  },
  {
    q: 'How does history rarity scoring work?',
    a: 'Accepted answers land in bands from Common Chronicle (10) to History Legend (100). Rare Archive and above also get rare-answer bonuses. Consecutive hits add streak bonuses. Wrong answers never score.',
  },
  {
    q: 'What history topics are included?',
    a: 'Empires, battles, figures, civilizations, eras, inventions, documents, and historic sites.',
  },
  {
    q: 'Can I play History Krillion on mobile?',
    a: 'Yes in a mobile browser. Type with the on-screen keyboard. No separate app is required.',
  },
  {
    q: 'Are alternate historical names accepted?',
    a: 'Yes. Common English names and recognized aliases are accepted when they match the curated bank for that prompt.',
  },
  {
    q: 'How many rounds are in the game?',
    a: `Seven rounds, ${HISTORY_CONFIG.promptSeconds} seconds each.`,
  },
  {
    q: 'How can I earn the highest score?',
    a: 'Skip the first textbook answer, aim for Obscure Record and History Legend hits, and protect your streak.',
  },
] as const;

export const HISTORY_FAQ_ITEMS = FAQS;

export default function HistorySeoArticle() {
  return (
    <article
      aria-labelledby="hist-seo-heading"
      className="border-t border-amber-500/25 bg-[#0e0a07] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          History Krillion · Think rarer. Dig deeper.
        </p>
        <h2
          id="hist-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          History Krillion — rare-answer chronicle guide
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Test your history knowledge. Discover uncommon records. Earn your archivist rank. The
          interface above is the full playable mode — this guide covers scoring, categories, ranks,
          and tips.
        </p>
        <p className="mt-5">
          <a
            href="#hist-play"
            className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border-2 border-amber-300/70 bg-gradient-to-r from-amber-500 to-stone-800 px-6 py-2.5 text-sm font-bold text-white`}
          >
            Play Now
          </a>
        </p>

        <section className="mt-12" aria-labelledby="what-heading">
          <h3 id="what-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            What is History Krillion?
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              A history knowledge and <strong className="text-white">rare-answer challenge</strong>.
              Players receive open-ended chronicle prompts. Multiple answers may be correct.
            </p>
            <p>
              Less common correct records earn more points. The objective is to complete seven rounds
              with the highest score and history rank.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="how-heading">
          <h3 id="how-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to play History Krillion
          </h3>
          <ol className={`${bodyFont.className} mt-4 list-decimal space-y-3 pl-5 text-base text-slate-300`}>
            <li>Start your chronicle dive.</li>
            <li>Read the history prompt.</li>
            <li>Think of a historically correct answer that fits.</li>
            <li>Enter your answer before the timer expires ({HISTORY_CONFIG.promptSeconds}s).</li>
            <li>Submit and discover its rarity score.</li>
            <li>Complete all seven rounds.</li>
            <li>Review your final score and history rank.</li>
          </ol>
          <ArticleShot
            src="/screenshots/history-prompt.webp?v=1-w"
            alt="History Krillion prompt with rarity meter, timer, answer field, and Submit"
            caption="Playable interface — history question card, countdown, answer field, Submit / Pass."
          />
        </section>

        <section className="mt-12" aria-labelledby="scoring-heading">
          <h3 id="scoring-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            History rarity scoring system
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Every accepted chronicle lands in a rarity band. Only curated correct answers (with
            aliases) score:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="rounded-xl border border-white/10 bg-[#1a120c]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="ml-2 text-amber-300">{t.pts} pts</span>
                <span className="mt-1 block text-sm text-slate-400">{t.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/history-reveal.webp?v=1-w"
            alt="History Krillion reveal showing rarity tier and points"
            caption="Reveal after a hit — rarity tier, points, and bonus breakdown."
          />
        </section>

        <section className="mt-12" aria-labelledby="categories-heading">
          <h3 id="categories-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Explore history question categories
          </h3>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {CATEGORIES.map((c) => (
              <li
                key={c.title}
                className="rounded-2xl border border-amber-500/25 bg-[#1a120c]/80 p-5"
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
            <li>Seven-round history challenge</li>
            <li>Empires, battles, figures, civilizations, eras</li>
            <li>Rare-answer scoring</li>
            <li>History rarity meter</li>
            <li>Countdown timer</li>
            <li>Alternate accepted historical names</li>
            <li>Streak bonuses</li>
            <li>Final score and achievement ranks</li>
            <li>Replay functionality</li>
          </ul>
          <ArticleShot
            src="/screenshots/history-miss.webp?v=1-w"
            alt="History Krillion miss screen with zero points"
            caption="Miss, pass, or timeout — +0, streak reset, then continue."
          />
        </section>

        <section className="mt-12" aria-labelledby="era-heading">
          <h3 id="era-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How to think in eras (not headlines)
          </h3>
          <div className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <p>
              Textbook boards favor Rome, WWII, and a short list of presidents. History Krillion
              rewards the next shelf: successor states, regional dynasties, and conflicts that
              rarely headline pop quizzes. When a prompt names an era, brainstorm inside that
              window first — a famous later figure will miss even if it “feels” historical.
            </p>
            <p>
              Naming aliases matter. The bank often accepts common English exonyms and alternate
              spellings (for example older romanizations), but not every nickname. Prefer the
              standard chronicle label you would see in a serious atlas or encyclopedia entry.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="prompt-shapes-heading">
          <h3
            id="prompt-shapes-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Annotated prompt shapes
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-4 text-base leading-relaxed text-slate-300`}>
            <li>
              <strong className="text-amber-100">“Name an empire / dynasty”</strong> — skip the
              first three classroom empires. Quiet polities and short-lived successor states dig
              deeper when they are in the bank.
            </li>
            <li>
              <strong className="text-amber-100">“Name a battle / siege”</strong> — tourist
              battlegrounds sit shallow. Look for theater-specific clashes or campaigns with less
              meme coverage.
            </li>
            <li>
              <strong className="text-amber-100">“Name a person who lived before year X”</strong> —
              famous rulers still count, but pre-threshold athletes, artisans, and regional leaders
              often outrank the celebrity everyone types first.
            </li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="tips-heading">
          <h3 id="tips-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Tips for finding rare history answers
          </h3>
          <ul className={`${bodyFont.className} mt-4 list-disc space-y-2 pl-5 text-base text-slate-300`}>
            <li>Skip the first textbook name everyone knows.</li>
            <li>Map the prompt to a region + century before naming a person or place.</li>
            <li>Prefer quieter empires, battles, and eras over meme history.</li>
            <li>Use accepted English names and well-known aliases — not invented titles.</li>
            <li>Make sure your answer actually fits the era or geography filter.</li>
            <li>Protect your streak — consecutive hits add bonus points.</li>
          </ul>
        </section>

        <section className="mt-12" aria-labelledby="ranks-heading">
          <h3 id="ranks-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Final results and history ranks
          </h3>
          <ul className="mt-6 space-y-2">
            {RANKS.map((r) => (
              <li
                key={r.name}
                className={`rounded-xl border px-4 py-3 ${
                  r.name === 'History Legend'
                    ? 'border-amber-400/40 bg-amber-500/10'
                    : 'border-white/10 bg-[#1a120c]/80'
                }`}
              >
                <span className="font-semibold text-white">{r.name}</span>
                <span className="ml-2 text-sm text-slate-400">{r.note}</span>
              </li>
            ))}
          </ul>
          <ArticleShot
            src="/screenshots/history-results.webp?v=1-w"
            alt="History Krillion final results with rank, score, and rundown"
            caption="Final results — history rank, score, prompt rundown, and Play Again."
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
                className="rounded-2xl border border-white/10 bg-[#1a120c]/80 px-5 py-4 open:border-amber-400/30"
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
              <Link href="/food-krillion" className="font-semibold text-amber-300 hover:underline">
                Food Krillion
              </Link>
            </li>
            <li>
              <Link href="/geography-krillion" className="font-semibold text-amber-300 hover:underline">
                Geography Krillion
              </Link>
            </li>
            <li>
              <Link href="/movies-krillion" className="font-semibold text-amber-300 hover:underline">
                Movies Krillion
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
