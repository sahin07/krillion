import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BaseballDiveGame from '@/components/baseball/BaseballDiveGame';
import BaseballSeoArticle, { BASEBALL_FAQ_ITEMS } from '@/components/baseball/BaseballSeoArticle';
import { getBaseballPack, toBaseballPublicPack } from '@/lib/dive/baseball';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/baseball-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Baseball Krillion – Play the Baseball Rarity Game Online',
  description:
    'Play Baseball Krillion, a seven-round baseball rarity challenge. Test your knowledge of teams, players, positions, rules, stadiums, and baseball history. Uncommon valid answers score more.',
  keywords: [
    'Baseball Krillion',
    'baseball trivia game',
    'baseball quiz',
    'baseball challenge',
    'baseball questions',
    'baseball rarity game',
    'krillion baseball',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Baseball Krillion – Play the Baseball Rarity Game Online',
    description:
      'Seven-round baseball rare-answer challenge — teams, players, positions, rules, stadiums, history.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Baseball Krillion – Baseball Rarity Game',
    description: 'Enter the ballpark. Find the rare answer. Free on KrillionPro.',
  },
};

export default function BaseballKrillionPage() {
  const initialPack = toBaseballPublicPack(getBaseballPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BASEBALL_FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main className="flex-1">
        <BaseballDiveGame initialPack={initialPack} />
        <BaseballSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
