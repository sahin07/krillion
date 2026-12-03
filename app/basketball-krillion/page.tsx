import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BasketballDiveGame from '@/components/basketball/BasketballDiveGame';
import BasketballSeoArticle, { BASKETBALL_FAQ_ITEMS } from '@/components/basketball/BasketballSeoArticle';
import { getBasketballPack, toBasketballPublicPack } from '@/lib/dive/basketball';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/basketball-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Basketball Krillion – Play the Broader Basketball Rarity Game Online',
  description:
    'Play Basketball Krillion, a rare-answer challenge beyond the NBA — WNBA, college, international basketball, positions and arenas. Uncommon correct answers score higher. Fan-made — not affiliated with the NBA or WNBA.',
  keywords: [
    'Basketball Krillion',
    'basketball trivia game',
    'WNBA quiz',
    'college basketball quiz',
    'basketball rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Basketball Krillion – Play the Broader Basketball Rarity Game Online',
    description:
      'Seven-round basketball rare-answer challenge — WNBA, college, legends, arenas, and international play.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Basketball Krillion – Broader Basketball Rarity Game',
    description: 'Think beyond the NBA. Find rarer valid answers on KrillionPro.',
  },
};

export default function BasketballKrillionPage() {
  const initialPack = toBasketballPublicPack(getBasketballPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: BASKETBALL_FAQ_ITEMS.map((item) => ({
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
        <BasketballDiveGame initialPack={initialPack} />
        <BasketballSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
