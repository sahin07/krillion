import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VariantDailyGame from '@/components/variant-daily/VariantDailyGame';
import VariantDailySeoArticle, {
  VARIANT_DAILY_FAQ_ITEMS,
} from '@/components/variant-daily/VariantDailySeoArticle';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/variant-daily-game';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Variant Daily Game – Play Today\'s Daily Challenge',
  description:
    'Play Variant Daily Game, a fresh daily answer challenge. Discover unusual answers, earn rarity points, and see how your score compares with other players.',
  keywords: [
    'Variant Daily Game',
    'Variant Daily Challenge',
    'Daily Rarity Game',
    'Daily Answer Game',
    'Daily Trivia Challenge',
    'Rare Answer Game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Variant Daily Game – Play Today\'s Daily Challenge',
    description:
      'One new challenge every day. Submit an unusual valid answer and earn rarity points on KrillionPro.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Variant Daily Game – Daily Challenge',
    description: 'One New Challenge. Countless Possible Answers. Free on KrillionPro.',
  },
};

export default function VariantDailyGamePage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: VARIANT_DAILY_FAQ_ITEMS.map((item) => ({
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
        <VariantDailyGame />
        <VariantDailySeoArticle />
      </main>
      <Footer />
    </div>
  );
}
