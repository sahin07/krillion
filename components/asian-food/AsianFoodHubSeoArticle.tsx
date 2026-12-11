import Link from 'next/link';
import { bodyFont, displayFont, pixelFont } from '@/lib/fonts';

const FAQS = [
  {
    q: 'What is Asian Food Krillion?',
    a: 'Asian Food Krillion is a collection of interactive food rarity games based on Asian dishes, ingredients, snacks, and drinks. This hub lists live challenges so you can pick a cuisine and play.',
  },
  {
    q: 'Can I play Asian Food Krillion for free?',
    a: 'Yes. Games on this hub run free in the browser on KrillionPro — no download required.',
  },
  {
    q: 'Which Asian cuisines are included?',
    a: 'The collection can include East Asian, Southeast Asian, South Asian, and Central Asian food traditions. Live packs appear as cards above; more cuisine pages ship over time.',
  },
  {
    q: 'What is East Asian Food Krillion?',
    a: 'It is a regional playable challenge featuring food from cuisines such as Chinese, Japanese, Korean, and Taiwanese — with its own question bank.',
  },
  {
    q: 'Are there separate Japanese and Korean food games?',
    a: 'Dedicated cuisine pages (Japanese, Korean, Chinese, and more) are planned. Until they launch, they may show as Coming Soon on this hub — only live pages are linked.',
  },
  {
    q: 'How are rare food answers calculated?',
    a: 'Answers are first validated for correctness against a curated bank. Rarity is then based on how uncommon that accepted answer is within the pack’s scoring bands.',
  },
  {
    q: 'Can I play Asian food and drink challenges?',
    a: 'Yes. East Asian Food or Drink Krillion mixes dishes, beverages, teas, snacks, and desserts in one dive.',
  },
  {
    q: 'Do I need to download anything?',
    a: 'No. Play directly in your browser on KrillionPro.',
  },
] as const;

export const ASIAN_FOOD_HUB_FAQ_ITEMS = FAQS;

const HOW_STEPS = [
  {
    title: 'Choose a food challenge',
    body: 'Select a live regional game from the cards above — or wait for Coming Soon packs to launch.',
  },
  {
    title: 'Read the question',
    body: 'Each round gives you a food-related prompt with a countdown timer.',
  },
  {
    title: 'Submit your answer',
    body: 'Type a valid answer that matches the question. Aliases are accepted when curated.',
  },
  {
    title: 'Discover its rarity',
    body: 'Earn more points when your valid answer lands in a rarer scoring band.',
  },
  {
    title: 'Get your final rank',
    body: 'Complete the challenge and see your results, depth, and rundown.',
  },
] as const;

const TIERS = [
  { name: 'Common', pts: '10' },
  { name: 'Unusual', pts: '20' },
  { name: 'Rare', pts: '40' },
  { name: 'Very Rare', pts: '60' },
  { name: 'Ultra Rare', pts: '80' },
  { name: 'Legendary', pts: '100' },
] as const;

export default function AsianFoodHubSeoArticle() {
  return (
    <article
      aria-labelledby="asian-food-hub-seo-heading"
      className="border-t border-amber-400/20 bg-[#080604] text-slate-200"
    >
      <div className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <p
          className={`${pixelFont.className} text-[8px] uppercase tracking-[0.18em] text-amber-300 sm:text-[9px]`}
        >
          Guide · Asian Food directory
        </p>
        <h2
          id="asian-food-hub-seo-heading"
          className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}
        >
          What Is Asian Food Krillion?
        </h2>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          Asian Food Krillion is a collection of food-themed rarity games where players answer
          questions about Asian cuisines, dishes, ingredients, snacks, and drinks. Each challenge
          rewards valid answers that fewer people submit — not just naming the most famous dish.
        </p>
        <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
          This page is the directory: pick a live game above, then play on that game’s own page.
          Regional and cuisine packs use separate question banks so challenges stay distinct.
        </p>

        <section className="mt-12" aria-labelledby="how-play-heading">
          <h3
            id="how-play-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            How to Play Asian Food Krillion
          </h3>
          <ol className="mt-6 space-y-4">
            {HOW_STEPS.map((step, i) => (
              <li
                key={step.title}
                className="rounded-2xl border border-amber-400/20 bg-[#1a1208]/80 p-5"
              >
                <p
                  className={`${pixelFont.className} text-[8px] uppercase tracking-wider text-amber-300`}
                >
                  Step {i + 1}
                </p>
                <h4 className={`${displayFont.className} mt-2 text-lg font-bold text-white`}>
                  {step.title}
                </h4>
                <p className={`${bodyFont.className} mt-2 text-sm leading-relaxed text-slate-300`}>
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12" aria-labelledby="rarity-heading">
          <h3 id="rarity-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            How Does Food Answer Rarity Work?
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Correctness is checked first. Accepted alternative names are supported. Invalid or
            unrelated answers do not earn points. Each game can customize tier names, but the
            collection shares the same point ladder:
          </p>
          <ul className="mt-6 space-y-2">
            {TIERS.map((t) => (
              <li
                key={t.name}
                className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1a1208]/80 px-4 py-3"
              >
                <span className="font-semibold text-white">{t.name}</span>
                <span className="text-amber-300">{t.pts} pts</span>
              </li>
            ))}
          </ul>
          <p className={`${bodyFont.className} mt-4 text-sm leading-relaxed text-slate-400`}>
            We do not claim a dish is “rare” only because it is uncommon in one country — scoring
            follows curated validity and rarity bands inside each pack.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="why-heading">
          <h3 id="why-heading" className={`${displayFont.className} text-2xl font-bold text-white`}>
            Discover Different Asian Cuisines Through Games
          </h3>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Asian cuisine includes many culinary traditions, ingredients, and cooking styles. These
            games are a playful way to discover unfamiliar dishes and test what you already know —
            regional food traditions, street snacks, noodles and rice dishes, desserts, teas, and
            classic beverages.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="hub-faq-heading">
          <h3
            id="hub-faq-heading"
            className={`${displayFont.className} text-2xl font-bold text-white`}
          >
            Asian Food Krillion FAQs
          </h3>
          <div className="mt-6 space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="rounded-2xl border border-white/10 bg-[#1a1208]/80 px-5 py-4 open:border-amber-400/30"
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
            Explore More Krillion Challenges
          </h3>
          <ul className={`${bodyFont.className} mt-4 space-y-2 text-base text-slate-300`}>
            <li>
              <Link href="/food-krillion" className="font-semibold text-amber-300 hover:underline">
                Food Krillion
              </Link>{' '}
              — general kitchen rarity
            </li>
            <li>
              <Link href="/baseball-krillion" className="font-semibold text-amber-300 hover:underline">
                Baseball Krillion
              </Link>
            </li>
            <li>
              <Link
                href="/premier-league-krillion"
                className="font-semibold text-amber-300 hover:underline"
              >
                Premier League Krillion
              </Link>
            </li>
            <li>
              <Link
                href="/variant-marvel-krillion"
                className="font-semibold text-amber-300 hover:underline"
              >
                Marvel Krillion
              </Link>
            </li>
            <li>
              <Link href="/deltarune-krillion" className="font-semibold text-amber-300 hover:underline">
                Deltarune Krillion
              </Link>
            </li>
            <li>
              <Link href="/krillion-animal" className="font-semibold text-amber-300 hover:underline">
                Animal Krillion
              </Link>
            </li>
            <li>
              <Link href="/science-krillion" className="font-semibold text-amber-300 hover:underline">
                Science Krillion
              </Link>
            </li>
            <li>
              <Link href="/wordplay-krillion" className="font-semibold text-amber-300 hover:underline">
                Wordplay Krillion
              </Link>
            </li>
            <li>
              <Link
                href="/one-in-a-krillion"
                className="font-semibold text-amber-300 hover:underline"
              >
                One in a Krillion
              </Link>
            </li>
            <li>
              <Link href="/games" className="font-semibold text-amber-300 hover:underline">
                All Krillion Games
              </Link>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
