import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/ocean-quahog';

export const metadata: Metadata = {
  title: 'Ocean Quahog – The Clam That Outlives Your Hot Takes | KrillionPro',
  description:
    'Ocean quahogs are real, absurdly long-lived clams. Here’s why the name stuck next to rare-answer ocean vibes on KrillionPro — and which games to play if you want that “deeper than shark” feeling. No daily spoilers.',
  keywords: [
    'ocean quahog',
    'ocean quahog meaning',
    'ocean quahog krillion',
    'quahog clam',
    'rare ocean answers',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'Ocean Quahog – long-lived clam, rare-answer metaphor',
    description:
      'A real Atlantic clam that can live for centuries — and a handy metaphor for answers that go deeper than “shark.”',
  },
};

const FAQS = [
  {
    q: 'What is an ocean quahog?',
    a: 'A real clam from cold Atlantic waters. Some individuals live for centuries, which is why scientists (and meme people) obsess over them.',
  },
  {
    q: 'Why is it next to Krillion searches?',
    a: 'Because rare-answer games reward the same instinct: skip the crowd animal, name something specific and still true. Quahog energy.',
  },
  {
    q: 'Will this page spoil today’s Daily Dive?',
    a: 'No. We don’t publish answer lists. Ever. This is meaning and vibe only.',
  },
  {
    q: 'Is there an Ocean Quahog game button?',
    a: 'Not a separate pack yet. Play Animal Krillion, Farflung, Daily Dive, or Unlimited for the same “go deeper” scoring.',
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
        eyebrow="Clam lore · Depth joke"
        title="Ocean Quahog"
        lead="Before it’s a Krillion metaphor, an ocean quahog is just a stubborn Atlantic clam that refuses to die on a human timeline. That’s why the name feels rare."
        parent={{ href: '/guides', label: 'Guides' }}
      >
        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            The animal, not the allegory
          </h2>
          <p className="mt-3">
            Ocean quahogs (also called Arctica islandica if you’re feeling formal) live in cold
            water and can keep going for hundreds of years. Rings in the shell read like tree rings.
            When people say the name with a grin, they’re usually pointing at that longevity — not
            asking for chowder recipes.
          </p>
          <p className="mt-3">
            So no: this isn’t a fake Pokémon. It’s a real bivalve with a ridiculous lifespan, and
            the internet noticed.
          </p>
        </section>

        <section className="rounded-2xl border border-cyan-400/30 bg-[#07122b]/80 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-300`}>
            THE KRILLION ANGLE
          </p>
          <p className="mt-2 text-sm sm:text-base">
            On this site, depth is a score. “Shark” might be correct. It might also be what half
            the lobby typed. Naming something as oddly specific as a century-old clam is the same
            muscle we train in rare-answer rounds: stay valid, leave the poster animal alone, dig
            once more.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            If you came to play, not to read clam facts
          </h2>
          <p className="mt-3">
            We don’t have a dedicated “Ocean Quahog mode” button yet. You don’t need one. These
            already scratch the itch:
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>
              <Link href="/krillion-animal" className="font-semibold text-cyan-300 hover:underline">
                Animal Krillion
              </Link>{' '}
              — wildlife rarity, seven rounds
            </li>
            <li>
              <Link href="/farflung" className="font-semibold text-cyan-300 hover:underline">
                Farflung
              </Link>{' '}
              — distant places / weird geography energy
            </li>
            <li>
              <Link href="/daily-challenge" className="font-semibold text-cyan-300 hover:underline">
                Daily Dive
              </Link>{' '}
              — shared set, ocean chrome, no spoilers from us
            </li>
            <li>
              <Link href="/unlimited-krillion" className="font-semibold text-cyan-300 hover:underline">
                Unlimited
              </Link>{' '}
              — free, no account, dive again when you’re hooked
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/krillion-animal"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-lime-300/50 bg-gradient-to-r from-[#3f6212] via-[#0e7490] to-[#3730a3] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play Animal Krillion
            </Link>
            <Link
              href="/guides/answers-today"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100`}
            >
              Hints only (no spoilers)
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            One practical tip
          </h2>
          <p className="mt-3">
            When a prompt smells oceanic, resist the celebrity megafauna for one extra breath. If
            the quieter thing is still true, that’s usually where the points hide. And if you’re
            wrong, you’re wrong — we don’t give style points for fiction.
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
      </GuideShell>
    </>
  );
}
