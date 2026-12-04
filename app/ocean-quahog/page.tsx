import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/ocean-quahog';

export const metadata: Metadata = {
  title: 'Ocean Quahog – Rare Ocean Culture & Krillion Depth | KrillionPro',
  description:
    'What is an ocean quahog — and why does the phrase fit rare-answer ocean culture on KrillionPro? Longevity, depth, rarity tips, and where to play Daily Dive, Animal Krillion, and Farflung. No daily spoilers.',
  keywords: [
    'ocean quahog',
    'ocean quahog meaning',
    'ocean quahog krillion',
    'quahog clam',
    'rare ocean answers',
    'deep ocean trivia',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Ocean Quahog – Rare Ocean Culture & Krillion Depth',
    description:
      'Ocean quahogs are famously long-lived clams — a perfect metaphor for rare, deep answers in KrillionPro ocean play.',
  },
};

const FAQS = [
  {
    q: 'What is an ocean quahog?',
    a: 'An ocean quahog is a real Atlantic clam species known for extreme longevity. In meme and rare-answer culture it stands for something that lives deep, lasts forever, and almost nobody names first.',
  },
  {
    q: 'What does ocean quahog have to do with Krillion?',
    a: 'KrillionPro’s rare-answer games reward uncommon but valid picks — the same instinct as naming a deep-ocean longevity icon instead of “shark.” This page explains the culture; playable ocean modes are Daily Dive, Animal Krillion, Farflung, and others.',
  },
  {
    q: 'Is this a Daily Dive spoiler page?',
    a: 'No. KrillionPro never publishes today’s answer lists. Ocean Quahog is meaning, metaphor, and rarity tips only.',
  },
  {
    q: 'Is Ocean Quahog a separate playable mode?',
    a: 'Not as its own curated pack yet. This is a full rich SEO guide. Use Animal Krillion, Farflung, Daily Dive, or Unlimited to practice the same rarity muscle.',
  },
  {
    q: 'Why do people search ocean quahog with Krillion?',
    a: 'The phrase mixes real deep-ocean trivia with the rare-answer joke: the deeper and less obvious the valid answer, the more it feels like a one-in-a-krillion hit.',
  },
  {
    q: 'Where should I play first?',
    a: 'Daily Dive for the shared set, Animal Krillion for wildlife rarity, or Farflung for cosmic / distant-place rarity. How to play Krillion covers the rules.',
  },
] as const;

const DEPTH_LANES = [
  {
    title: 'Longevity as rarity',
    body: 'Ocean quahogs are famous for living centuries. In rare-answer play, that energy means: go past the first fish everyone names.',
  },
  {
    title: 'Depth vs. popularity',
    body: 'Shallow answers are still valid — they just score less. Deep valid picks sink your meter the way a trench sinks a sub.',
  },
  {
    title: 'Ocean culture, not spoilers',
    body: 'This page talks metaphor and tips. It will not list today’s Daily Dive answers or dump curated banks.',
  },
  {
    title: 'Related playable water',
    body: 'Animal Krillion, Farflung, Daily Dive, and Unlimited already run the rarity loop while a dedicated quahog pack stays optional later.',
  },
] as const;

export default function OceanQuahogPage() {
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
        eyebrow="Ocean culture · Rare depth"
        title="Ocean Quahog"
        lead="Ocean quahogs are real long-lived clams — and a perfect metaphor for rare-answer depth on KrillionPro: valid, uncommon, and almost nobody’s first typed guess."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <section className="rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-300`}>
            SHORT ANSWER
          </p>
          <p className="mt-2 text-sm sm:text-base">
            An <strong className="text-white">ocean quahog</strong> is a deep-living Atlantic clam
            known for extreme age. On KrillionPro, the phrase maps to rare-answer culture: skip the
            crowd fish, stay valid, go deeper.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            What an ocean quahog is (for real)
          </h2>
          <p className="mt-3">
            Outside meme searches, ocean quahogs are bivalves from cold Atlantic waters. They show
            up in science and nature writing because some individuals live for centuries — a living
            timeline folded into a shell. That longevity is why the name feels “rare” even before
            anyone opens a trivia game.
          </p>
          <p className="mt-3">
            This page is not a biology textbook and not a Daily Dive answer key. It is the rich SEO
            guide for people who typed <em>ocean quahog</em> next to Krillion-style rare-answer
            curiosity.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Why the phrase fits Krillion rarity
          </h2>
          <p className="mt-3">
            KrillionPro games ask open prompts with many valid answers. Common correct picks barely
            move your depth. Uncommon correct picks sink you. Naming something as specific and
            deep-ocean as an ocean quahog is the same instinct as chasing a One in a Krillion tier:
            still true, almost nobody’s reflex.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {DEPTH_LANES.map((lane) => (
              <li
                key={lane.title}
                className="rounded-xl border border-white/10 bg-[#07122b]/70 px-4 py-3"
              >
                <p className="font-semibold text-cyan-200">{lane.title}</p>
                <p className="mt-1.5 text-sm text-slate-400">{lane.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Tips for rarer ocean-style answers
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            <li>
              <strong className="text-white">Leave the poster animal alone first.</strong> Shark,
              dolphin, whale — often valid, often mid.
            </li>
            <li>
              <strong className="text-white">Prefer specific over vague.</strong> A named clam,
              trench, or quiet species beats “fish” when the bank allows it.
            </li>
            <li>
              <strong className="text-white">Stay valid.</strong> Made-up Latin never scores. Rarity
              without correctness is a miss.
            </li>
            <li>
              <strong className="text-white">Use the clock.</strong> On live dives you still have
              seconds — dig, then submit.
            </li>
            <li>
              <strong className="text-white">Never hunt spoilers here.</strong> Answers today stays
              hints-only on KrillionPro.
            </li>
          </ol>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Play related ocean & rarity modes
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/daily-challenge"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-[#e9d5ff] bg-gradient-to-r from-[#6d28d9] via-[#3730a3] to-[#0e7490] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play Daily Dive
            </Link>
            <Link
              href="/krillion-animal"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-lime-300/50 bg-black/40 px-6 py-2.5 text-sm font-bold text-lime-100`}
            >
              Animal Krillion
            </Link>
            <Link
              href="/farflung"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-fuchsia-300/40 bg-black/40 px-6 py-2.5 text-sm font-bold text-fuchsia-100`}
            >
              Farflung
            </Link>
            <Link
              href="/unlimited-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-cyan-300/40 bg-black/40 px-6 py-2.5 text-sm font-bold text-cyan-100`}
            >
              Unlimited (free / endless)
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Related guides</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <Link href="/what-is-a-krillion" className="font-semibold text-cyan-300 hover:underline">
                What is a Krillion?
              </Link>{' '}
              — made-up number + game meaning (includes the krill pun)
            </li>
            <li>
              <Link href="/guides/too-clever" className="font-semibold text-cyan-300 hover:underline">
                Too Clever tips
              </Link>{' '}
              — why clever-but-common answers stall depth
            </li>
            <li>
              <Link href="/guides/answers-today" className="font-semibold text-cyan-300 hover:underline">
                Answers today (hints only)
              </Link>{' '}
              — anti-spoiler policy
            </li>
            <li>
              <Link href="/how-to-play-krillion" className="font-semibold text-cyan-300 hover:underline">
                How to play Krillion
              </Link>{' '}
              — rules and tiers
            </li>
          </ul>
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
      </GuideShell>
    </>
  );
}
