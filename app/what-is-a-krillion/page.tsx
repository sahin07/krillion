import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/what-is-a-krillion';

export const metadata: Metadata = {
  title: 'What Is a Krillion? Meaning, Number & the Game | KrillionPro',
  description:
    'What is a krillion? It is a made-up huge-number word — and the name of rare-answer trivia on KrillionPro. Meaning, real -illion names, krill pun, tiers, and how the game works.',
  keywords: [
    'what is a krillion',
    'krillion meaning',
    'is krillion a real number',
    'how much is a krillion',
    'krillion game',
    'one in a krillion meaning',
    'one in a krillion happy feet',
    'happy feet one in a krillion',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'What Is a Krillion? Meaning, Number & the Game',
    description:
      'Krillion is not an official number — it is a playful huge-amount word and the rare-answer game on KrillionPro.',
  },
};

const REAL_ILLIONS = [
  { name: 'Million', zeros: '6', note: '1,000,000' },
  { name: 'Billion', zeros: '9', note: 'short scale (English today)' },
  { name: 'Trillion', zeros: '12', note: 'next step up' },
  { name: 'Quadrillion', zeros: '15', note: 'Latin prefix + -illion' },
  { name: 'Quintillion', zeros: '18', note: 'still official naming' },
  { name: 'Decillion', zeros: '33', note: 'far past everyday talk' },
  { name: 'Centillion', zeros: '303', note: 'short-scale extreme' },
] as const;

const FAQS = [
  {
    q: 'What is a krillion?',
    a: 'A krillion is a made-up number word people use like zillion or gazillion to mean an enormous, uncountable amount. On KrillionPro it is also the name of a free rare-answer trivia game in the browser.',
  },
  {
    q: 'How much is a krillion?',
    a: 'There is no exact amount. Because krillion is not a defined number, it has no fixed count of zeros. It simply means “huge,” the way someone might say they have a zillion emails.',
  },
  {
    q: 'Is krillion a real number?',
    a: 'No. Neither the short scale nor the long scale lists a krillion. Official English names run million, billion, trillion, quadrillion, and so on — krillion is playful slang, not math.',
  },
  {
    q: 'Is a krillion bigger than a trillion?',
    a: 'Only as a joke. Since a krillion has no defined value, you cannot compare it to a trillion exactly. People use it to sound bigger than any number they can count.',
  },
  {
    q: 'What is the Krillion meaning in the game name?',
    a: 'On KrillionPro the name is a pun: krill (tiny ocean animals that swarm in vast numbers) plus -illion (the ending of huge number words). The joke fits a game about standing out from the crowd of obvious answers.',
  },
  {
    q: 'What does “one in a krillion” mean?',
    a: 'It pushes “one in a million” further — rarer than any real number could describe. The joke line shows up in Happy Feet Two (2011), where a krill character calls himself “one in a krillion.” On KrillionPro it is the top rarity tier (often 100 points) and the name of a playable mode.',
  },
  {
    q: 'Is “one in a krillion” from Happy Feet?',
    a: 'The phrase is widely tied to Happy Feet Two: a krill voiced in that film uses “one in a krillion,” and the line later spread as a meme. KrillionPro uses the same rare-flex idea for scoring — not as a movie tie-in or official studio product.',
  },
  {
    q: 'How do I play Krillion on KrillionPro?',
    a: 'Daily Dive usually gives eight open prompts with twenty seconds each. Type a valid answer; uncommon correct hits score more and become ocean depth. Start from How to play Krillion or Daily Dive.',
  },
  {
    q: 'Is KrillionPro the same as other Krillion sites?',
    a: 'No. KrillionPro is an independent site on krillionpro.com with curated answer banks and its own packs, guides, and scoring. It is not affiliated with other domains that use a similar name.',
  },
] as const;

export default function WhatIsAKrillionPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <GuideShell
        eyebrow="Meaning · Number · Game"
        title="What is a Krillion?"
        lead="Two honest answers: a playful made-up huge-number word — and the rare-answer trivia game you play free on KrillionPro. This page covers meaning, real -illion names, the krill pun, scoring, and how our site differs from a crowd-count rarity game."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <section className="rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-300`}>
            SHORT ANSWER
          </p>
          <p className="mt-2 text-sm sm:text-base">
            <strong className="text-white">A krillion is not a real number.</strong> It belongs with
            zillion, gazillion, and bajillion — slang for “an enormous amount.” On this site,{' '}
            <strong className="text-white">Krillion</strong> is also the game: open prompts, many
            valid answers, and rarer correct picks that sink you deeper.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What is a Krillion? A made-up number word
          </h2>
          <p className="mt-3">
            If you typed “what is a krillion” into a search bar, you probably wanted a definition,
            not a lecture. Everyday English already has a family of fake huge numbers. People say
            “a zillion things to do” or “a gazillion unread messages” when they mean more than they
            can count. <em>Krillion</em> sits in that same comic register: it sounds like million /
            billion / trillion, so it feels numerical, but nobody agreed on how many zeros it has.
          </p>
          <p className="mt-3">
            That vagueness is the point. Real number names are for ledgers and textbooks. Informal
            -illion words are for emphasis. When someone says “a krillion,” they are not claiming a
            scientific constant — they are stacking the joke higher than “a million” can reach.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-cyan-200">Not official</p>
              <p className="mt-1.5 text-sm text-slate-400">
                No dictionary of mathematics lists a krillion as a defined power of ten.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-cyan-200">Just huge</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Like zillion or bajillion, it means “too many to bother counting.”
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-cyan-200">A krill pun</p>
              <p className="mt-1.5 text-sm text-slate-400">
                On KrillionPro the spelling also nods to ocean krill — tiny swimmers in vast swarms.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-cyan-200">Rarest tier</p>
              <p className="mt-1.5 text-sm text-slate-400">
                “One in a krillion” is our top rarity band for a valid answer almost nobody would try
                first.
              </p>
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Is krillion a real number? The real -illion names
          </h2>
          <p className="mt-3">
            English large-number names above a thousand usually follow a pattern: a Latin-flavoured
            prefix plus <em>-illion</em>. In the short scale (what most English speakers use today),
            each full step adds three zeros. Here is a compact map of names that actually exist —
            notice that <strong className="text-white">krillion never appears</strong>:
          </p>
          <ul className="mt-4 space-y-2">
            {REAL_ILLIONS.map((row) => (
              <li
                key={row.name}
                className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3"
              >
                <span className="font-semibold text-white">{row.name}</span>
                <span className="text-sm text-cyan-300">~10^{row.zeros}</span>
                <span className="w-full text-sm text-slate-400 sm:w-auto">{row.note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-slate-400">
            Between decillion and centillion sit many more official names (undecillion, vigintillion,
            and so on). Still no krillion. Its first letter does not come from that Latin counting
            sequence — it comes from wordplay.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Short scale vs long scale — and where a krillion fits
          </h2>
          <p className="mt-3">
            Large-number naming has two traditional systems that reuse the same words with different
            values after a million. That is why “billion” historically meant different things in
            different countries.
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-[#67e8f9]/20 bg-[#07122b]/60 px-4 py-3">
              <p className="font-semibold text-cyan-200">Short scale</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Used in modern American (and now most British) English: billion = 10⁹, trillion =
                10¹², each named step ×1,000.
              </p>
            </div>
            <div className="rounded-xl border border-[#67e8f9]/20 bg-[#07122b]/60 px-4 py-3">
              <p className="font-semibold text-cyan-200">Long scale</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Older European pattern: a billion was 10¹² (a million millions). Same words, different
                sizes — which is why slang huge-numbers stay safely vague.
              </p>
            </div>
          </div>
          <p className="mt-3">
            Whichever scale you prefer, the answer to “how much is a krillion?” stays the same:{' '}
            <strong className="text-white">it has no value.</strong> Same for zillion, gazillion, or
            bajillion. Their job is to sound like a real number while staying deliberately fuzzy.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Krillion meaning on this site: krill plus -illion
          </h2>
          <p className="mt-3">
            KrillionPro takes the slang word in a second, more literal direction. Krill are tiny
            crustaceans that live in open water, often in enormous swarms. Whales, seals, penguins,
            and fish feed on them — a keystone of many ocean food webs. A single animal is almost
            invisible; a swarm looks like weather.
          </p>
          <p className="mt-3">
            Glue <em>krill</em> to <em>-illion</em> and you get a name for a vast crowd of small
            things. That picture fits rare-answer trivia: everyone faces the same prompt, most
            players drift with the obvious hit, and the interesting score is the one that leaves the
            swarm without leaving the rules.
          </p>
          <p className="mt-3">
            On KrillionPro that metaphor becomes a playable ocean. Points turn into metres of depth.
            Common valid answers barely leave the sunlit shallows. Uncommon valid answers drop you
            toward the wreck and the trench. The brand is not “guess the one secret word” — it is
            “be correct, then be uncommon.”
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What does “one in a krillion” mean?
          </h2>
          <p className="mt-3">
            “One in a million” already means rare and special. “One in a krillion” pushes the joke
            past any real statistic: rarer than the language of official numbers can measure. The
            line is famously tied to <strong className="text-white">Happy Feet Two</strong> (2011),
            where a krill character calls himself “one in a krillion” — a punchline that later
            circulated as a meme and fits the rarity-flex of this game style.
          </p>
          <p className="mt-3">
            On KrillionPro it is three related things — a{' '}
            <Link href="/i-am-one-in-a-krillion" className="font-semibold text-cyan-300 hover:underline">
              brand punchline
            </Link>
            , the top rarity tier on many packs, and a{' '}
            <Link href="/one-in-a-krillion" className="font-semibold text-cyan-300 hover:underline">
              playable mode
            </Link>
            . We are not a Happy Feet product; the movie line is cultural context for the phrase.
          </p>
          <p className="mt-3">
            Scoring on our site uses <strong className="text-white">curated rarity tiers</strong>,
            not a live “how many other players typed this today” percentage. Each prompt ships with
            a prepared bank:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-300">
            <li>
              <strong className="text-white">Miss</strong> — no valid answer in time (0 pts)
            </li>
            <li>
              <strong className="text-white">Plankton</strong> — 10 pts (crowd hit)
            </li>
            <li>
              <strong className="text-white">Too Clever</strong> — 15 pts (clever but common)
            </li>
            <li>
              <strong className="text-white">Schooler</strong> — 30 pts
            </li>
            <li>
              <strong className="text-white">Rare</strong> — 60 pts
            </li>
            <li>
              <strong className="text-white">Deep Cut</strong> — 85 pts
            </li>
            <li>
              <strong className="text-white">One in a Krillion</strong> — 100 pts (top tier)
            </li>
          </ul>
          <p className="mt-3 text-sm text-slate-400">
            Depth math on ocean-style modes: about 10 metres per point. A 100-point top-tier hit
            alone sinks 1,000 m. A perfect 700-point style run would land around 7,000 m. Details
            live in{' '}
            <Link href="/how-to-play-krillion" className="font-semibold text-cyan-300 hover:underline">
              How to play Krillion
            </Link>{' '}
            and the{' '}
            <Link href="/#krillion-guide" className="font-semibold text-cyan-300 hover:underline">
              homepage guide
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            How the Krillion game works on KrillionPro
          </h2>
          <p className="mt-3">
            This is the playable meaning of the word on our domain — independent of other sites that
            use a similar name.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-white">Open prompts</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Daily Dive usually deals eight prompts — name a bird, a river, a film, and so on.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-white">Twenty seconds each</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Type one answer, Submit, or Pass. Timeouts score +0 and the dive continues.
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-white">Curated banks</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Judging matches aliases against a prepared list — not a chatbot inventing scores mid-
                dive. See{' '}
                <Link href="/is-krillion-ai" className="text-cyan-300 hover:underline">
                  Is Krillion AI?
                </Link>
                .
              </p>
            </li>
            <li className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3">
              <p className="font-semibold text-white">Points become depth</p>
              <p className="mt-1.5 text-sm text-slate-400">
                Ocean HUD and zones show how far a rare run actually went — shallows to trench.
              </p>
            </li>
          </ul>
          <p className="mt-4">
            Beyond the daily set you can practise on{' '}
            <Link href="/unlimited-krillion" className="font-semibold text-cyan-300 hover:underline">
              Unlimited
            </Link>
            , browse dates on the{' '}
            <Link href="/krillion-archive" className="font-semibold text-cyan-300 hover:underline">
              Archive
            </Link>{' '}
            (prompt-safe, no answer dumps), flip the scoring idea on{' '}
            <Link href="/reverse-krillion" className="font-semibold text-cyan-300 hover:underline">
              Noillirk / Reverse
            </Link>
            , or open themed packs from{' '}
            <Link href="/krillion-categories" className="font-semibold text-cyan-300 hover:underline">
              Categories
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What a Krillion is not
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-white">Not a real SI number</strong> — you will not find it on
              a powers-of-ten chart next to googol or centillion as an official unit.
            </li>
            <li>
              <strong className="text-white">Not a single-correct quiz</strong> — many answers can be
              valid; rarity separates a shallow hit from a deep one.
            </li>
            <li>
              <strong className="text-white">Not Wordle</strong> — you are not hunting one secret
              spelling for the day; you are choosing among many truths.
            </li>
            <li>
              <strong className="text-white">Not account-gated</strong> — core play on KrillionPro is
              free in the browser with no install required.
            </li>
            <li>
              <strong className="text-white">Not another site’s clone page</strong> — this explainer
              describes KrillionPro’s curated banks, 8×20s Daily Dive shape, and independent packs.
              Other domains may use the word differently.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Spellings people search
          </h2>
          <p className="mt-3">
            Searchers often mistype the brand: Krilion, Kirllion, Cryllion, or playful mashups. Close
            enough still lands people looking for rare-answer play. Soft landings like{' '}
            <Link href="/curryillion" className="font-semibold text-cyan-300 hover:underline">
              Curryillion
            </Link>
            ,{' '}
            <Link href="/footbillion" className="font-semibold text-cyan-300 hover:underline">
              Footbillion
            </Link>
            , and{' '}
            <Link href="/kegillion" className="font-semibold text-cyan-300 hover:underline">
              Kegillion
            </Link>{' '}
            are intentional brand-flavour pages — not separate maths definitions. The canonical idea
            stays: uncommon correct answers score more.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What is a Krillion, in one line
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            <li className="rounded-xl border border-fuchsia-400/25 bg-fuchsia-500/10 px-4 py-3">
              <p className="font-semibold text-fuchsia-200">As a number</p>
              <p className="mt-1.5 text-sm text-slate-300">
                A made-up huge amount — no zeros, no official scale.
              </p>
            </li>
            <li className="rounded-xl border border-cyan-400/25 bg-cyan-500/10 px-4 py-3">
              <p className="font-semibold text-cyan-200">As a name</p>
              <p className="mt-1.5 text-sm text-slate-300">
                Krill + -illion — a vast swarm you try to leave with a rarer valid pick.
              </p>
            </li>
            <li className="rounded-xl border border-white/15 bg-[#07122b]/80 px-4 py-3">
              <p className="font-semibold text-white">As a score</p>
              <p className="mt-1.5 text-sm text-slate-300">
                Top tier on KrillionPro: correct, curated-rare, and deep.
              </p>
            </li>
          </ul>
          <p className={`${bodyFont.className} mt-4 text-sm text-slate-400`}>
            KrillionPro is an independent, fan-friendly trivia site at krillionpro.com. Themed packs
            that reference other franchises are recreational fan trivia — not official products of
            those trademark owners. More about the project on{' '}
            <Link href="/about" className="font-semibold text-cyan-300 hover:underline">
              About
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-cyan-400/30"
              >
                <summary className="cursor-pointer list-none font-semibold text-white">
                  {item.q}
                </summary>
                <p className={`${bodyFont.className} mt-3 text-sm text-slate-300`}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Keep diving
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
                Daily Dive
              </Link>{' '}
              — today’s shared rare-answer set
            </li>
            <li>
              <Link href="/how-to-play-krillion" className="font-semibold text-cyan-300 hover:underline">
                How to play Krillion
              </Link>{' '}
              — rules, tiers, tips
            </li>
            <li>
              <Link href="/games-like-krillion" className="font-semibold text-cyan-300 hover:underline">
                Games like Krillion
              </Link>{' '}
              — similar free browser habits
            </li>
            <li>
              <Link href="/i-am-one-in-a-krillion" className="font-semibold text-cyan-300 hover:underline">
                I am one in a krillion
              </Link>{' '}
              — catchphrase + top tier story
            </li>
          </ul>
        </section>
      </GuideShell>
    </>
  );
}
