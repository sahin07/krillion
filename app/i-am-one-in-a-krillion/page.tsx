import type { Metadata } from 'next';
import Link from 'next/link';
import GuideShell from '@/components/guides/GuideShell';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/i-am-one-in-a-krillion';

export const metadata: Metadata = {
  title: 'I Am One in a Krillion – Brand Story & Rare-Answer Meme | KrillionPro',
  description:
    'I am one in a krillion (also searched as one in krillion) — the rarest tier, the brand punchline, and the playable One in a Krillion dive on KrillionPro. What the phrase means and how to chase it.',
  keywords: [
    'I am one in a krillion',
    'one in a krillion',
    'one in krillion',
    'one in a krillion meaning',
    'one in a krillion happy feet',
    'happy feet one in a krillion',
    'Krillion meme',
    'rarest Krillion answer',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: `${SITE_CONFIG.url}${PAGE_PATH}`,
    siteName: SITE_CONFIG.name,
    title: 'I Am One in a Krillion – Brand Story & Meme',
    description:
      'The rarest rarity tier, the catchphrase, and the playable mode — what “one in a krillion” means on KrillionPro.',
  },
};

const FAQS = [
  {
    q: 'What does “I am one in a krillion” mean?',
    a: 'It is the brand punchline for the rarest kind of hit — a valid answer almost nobody else would type first. The joke is famously linked to Happy Feet Two, where a krill character says “one in a krillion.” On KrillionPro it also names the top rarity tier and a playable mode. “One in krillion” without the “a” is the same idea.',
  },
  {
    q: 'Is “I am one in a krillion” from Happy Feet?',
    a: 'The catchphrase is widely associated with Happy Feet Two (2011). KrillionPro uses that rare-flex energy for scoring and branding — it is not an official Happy Feet game.',
  },
  {
    q: 'Is One in a Krillion a tier or a game?',
    a: 'Both. Many packs use “One in a Krillion” (or a themed Legend label) as the top score band. Separately, /one-in-a-krillion is a full playable rare-answer dive.',
  },
  {
    q: 'How do I get a One in a Krillion score?',
    a: 'Submit a curated answer that sits in the highest rarity band for that prompt. Skip the crowd favorite and the clever-but-common dodge — go further out while staying valid.',
  },
  {
    q: 'Is this an official slogan for another company?',
    a: 'No. It is KrillionPro’s own rare-answer brand language for this site and its games.',
  },
  {
    q: 'Where should I play first?',
    a: 'Try the playable One in a Krillion mode, or start with Daily Dive and How to play Krillion if you are new.',
  },
] as const;

export default function IAmOneInAKrillionPage() {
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
        eyebrow="Brand · Meme"
        title="I am one in a krillion"
        lead="The phrase is the rarest flex in rare-answer play — a correct hit so uncommon it feels like you alone found it. Searches for “one in krillion” (missing the “a”) mean the same line. Here is what it means on KrillionPro — including the Happy Feet Two connection."
        parent={null}
      >
        <section className="rounded-2xl border border-fuchsia-400/35 bg-fuchsia-500/10 p-5">
          <p className={`${pixelFont.className} text-[8px] tracking-wider text-fuchsia-300`}>
            THE LINE
          </p>
          <p
            className={`${pixelFont.className} mt-3 text-[clamp(1rem,3.5vw,1.45rem)] leading-snug text-white [text-shadow:3px_0_0_#7c3aed,-2px_0_0_#22d3ee]`}
          >
            I AM ONE IN A KRILLION
          </p>
          <p className="mt-3 text-sm text-slate-300">
            Not “I got lucky.” Not “I typed fast.” Valid — and almost nobody else went there first.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Happy Feet Two and the meme
          </h2>
          <p className="mt-3">
            The catchphrase is widely tied to <strong className="text-white">Happy Feet Two</strong>{' '}
            (2011): a krill character calls himself “one in a krillion,” twisting “one in a million”
            into a swarm joke. That line spread online as a meme and now doubles as the name of the
            rarest scoring tier in rare-answer trivia. KrillionPro is independent fan-style play —
            not a studio or Happy Feet product.
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            Three meanings on KrillionPro
          </h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5">
            <li>
              <strong className="text-white">The top rarity tier</strong> — often 100 points on
              ocean-style banks; themed packs may say Legend instead, same idea.
            </li>
            <li>
              <strong className="text-white">The brand catchphrase</strong> — shorthand for chasing
              uncommon correct answers instead of the first obvious hit.
            </li>
            <li>
              <strong className="text-white">The playable mode</strong> —{' '}
              <Link href="/one-in-a-krillion" className="font-semibold text-cyan-300 hover:underline">
                One in a Krillion
              </Link>{' '}
              is a full dive built around that hunt.
            </li>
          </ol>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>
            How to earn the line
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>Let the plankton answer go.</li>
            <li>Skip the clever dodge everyone else also thought of (Too Clever trap).</li>
            <li>Pick a specific, still-valid outlier the bank recognizes.</li>
            <li>Read the reveal — learn what “deep” looked like for that prompt.</li>
          </ul>
          <p className="mt-3 text-sm">
            New to the rules?{' '}
            <Link href="/how-to-play-krillion" className="font-semibold text-cyan-300 hover:underline">
              How to play Krillion
            </Link>
            . Climbing past mid tiers?{' '}
            <Link href="/guides/too-clever" className="font-semibold text-cyan-300 hover:underline">
              Too Clever tips
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>Play it</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/one-in-a-krillion"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-2xl border-2 border-[#e9d5ff] bg-gradient-to-r from-[#6d28d9] via-[#3730a3] to-[#0e7490] px-6 py-2.5 text-sm font-bold text-white`}
            >
              Play One in a Krillion
            </Link>
            <Link
              href="/daily-challenge"
              className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-6 py-2.5 text-sm font-bold text-slate-100`}
            >
              Today’s Daily Dive
            </Link>
          </div>
        </section>

        <section>
          <h2 className={`${pixelFont.className} text-sm text-white sm:text-base`}>FAQ</h2>
          <div className="mt-4 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#07122b]/80 px-5 py-4 open:border-fuchsia-400/30"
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
