import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegalPageNav from '@/components/LegalPageNav';
import { bodyFont, displayFont } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'About The Krillion Game Free | KrillionPro',
  description:
    'What is Krillion? About KrillionPro — Krillion free rare-answer trivia in the browser, no account required. Curated banks, Daily Dive, Unlimited, Archive, and themed packs. Independent site at krillionpro.com.',
  keywords: [
    'krillion free',
    'free krillion game',
    'about krillion',
    'what is krillion',
    'the krillion game',
    'krillionpro',
  ],
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-[#040816]">
        <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <p
            className={`${displayFont.className} text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300`}
          >
            About
          </p>
          <h1 className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}>
            About the Krillion game on KrillionPro
          </h1>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            A small, independent home for rare-answer trivia — where uncommon correct answers sink
            you deeper.
          </p>

          <div className={`${bodyFont.className} mt-10 space-y-6 text-base leading-relaxed text-slate-300`}>
            <section>
              <h2 className={`${displayFont.className} text-xl font-bold text-white`}>What this is</h2>
              <p className="mt-3">
                KrillionPro is a free browser games site — Krillion free means you open the page and
                dive. Each prompt is open (for example “Name a bird”) with a short timer. Any valid
                answer can count, but rarer correct picks score more and add ocean depth. No
                download and no account required for the core games.
              </p>
              <p className="mt-3">
                Start with{' '}
                <Link href="/daily-challenge" className="text-cyan-300 hover:underline">
                  Daily Dive
                </Link>{' '}
                (eight shared prompts, 20 seconds each), practise anytime on{' '}
                <Link href="/unlimited-krillion" className="text-cyan-300 hover:underline">
                  Unlimited
                </Link>
                , browse earlier days on the{' '}
                <Link href="/krillion-archive" className="text-cyan-300 hover:underline">
                  Archive
                </Link>
                , or open themed packs such as{' '}
                <Link href="/minecraft-krillion-game" className="text-cyan-300 hover:underline">
                  Minecraft Krillion
                </Link>
                . A full index lives on{' '}
                <Link href="/krillion-categories" className="text-cyan-300 hover:underline">
                  Krillion categories
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Who makes it</h2>
              <p className="mt-3">
                KrillionPro is an independent project on{' '}
                <a href="https://krillionpro.com" className="text-cyan-300 hover:underline">
                  krillionpro.com
                </a>
                . The packs, scoring engine, guides, and design are built for this domain. It is not
                affiliated with other sites that use similar gameplay ideas. Themed packs that
                reference other franchises are fan-made trivia — not official products of those
                trademark owners.
              </p>
              <p className="mt-3">
                The site exists because rare-answer play is more interesting than multiple-choice
                trivia: two players can both be “right,” and the deeper one still feels like a find.
                We ship playable boards first, then write human guides that explain the ladder —
                not thin keyword pages that only exist for search.
              </p>
            </section>

            <section>
              <h2 className={`${displayFont.className} text-xl font-bold text-white`}>
                Where the answers come from
              </h2>
              <p className="mt-3">
                There is no chatbot inventing scores on the fly. Each pack uses a curated answer
                bank with rarity tiers written for that mode. Spelling aliases are accepted when they
                match the bank. If a correct answer is refused, tell us on the{' '}
                <Link href="/contact" className="text-cyan-300 hover:underline">
                  contact page
                </Link>{' '}
                — we review misses by hand when expanding packs. For the word itself, see{' '}
                <Link href="/what-is-a-krillion" className="text-cyan-300 hover:underline">
                  What is a Krillion?
                </Link>
                . For judging trust, see{' '}
                <Link href="/is-krillion-ai" className="text-cyan-300 hover:underline">
                  Is Krillion AI?
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className={`${displayFont.className} text-xl font-bold text-white`}>
                How rarity banks get curated
              </h2>
              <p className="mt-3">
                For every prompt we seed a wide set of valid labels, then sort them by how likely a
                typical player is to type them under time pressure. Household names and textbook
                chapter titles land in Plankton or Too Clever. Regional, short-lived, technical, or
                constraint-satisfying outliers move into Rare, Deep Cut, and One in a Krillion.
              </p>
              <p className="mt-3">
                Banks are pack-specific: Animal Krillion does not reuse Daily Dive tiers, and a
                letter-constrained country prompt is not scored like an open “name a country.” When
                we expand a bank, we check aliases, trademark-safe wording on themed packs, and
                whether a clever near-miss actually fits the prompt’s filters.
              </p>
            </section>

            <section>
              <h2 className={`${displayFont.className} text-xl font-bold text-white`}>How rarity is scored</h2>
              <p className="mt-3">
                Valid answers land in tiers from Plankton (common) up to One in a Krillion (top
                rarity). Points become depth — 10 metres per point. Tiers are set in the curated
                bank for each pack; they are not live crowd-count percentages. Read the{' '}
                <Link href="/how-to-play-krillion" className="text-cyan-300 hover:underline">
                  how to play guide
                </Link>{' '}
                or the{' '}
                <Link href="/#krillion-guide" className="text-cyan-300 hover:underline">
                  homepage Krillion guide
                </Link>{' '}
                for tiers, tips, and FAQs.
              </p>
            </section>

            <section>
              <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Get in touch</h2>
              <p className="mt-3">
                Found a refused correct answer, a typo, or a bug? Visit{' '}
                <Link href="/contact" className="text-cyan-300 hover:underline">
                  Contact
                </Link>{' '}
                or email{' '}
                <a href="mailto:hello@krillionpro.com" className="text-cyan-300 hover:underline">
                  hello@krillionpro.com
                </a>
                . Also see our{' '}
                <Link href="/privacy" className="text-cyan-300 hover:underline">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link href="/terms" className="text-cyan-300 hover:underline">
                  Terms of Use
                </Link>
                .
              </p>
            </section>

            <LegalPageNav current="/about" />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
