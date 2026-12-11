import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EastAsianFoodDiveGame from '@/components/east-asian-food/EastAsianFoodDiveGame';
import EastAsianFoodSeoArticle, {
  EAST_ASIAN_FOOD_FAQ_ITEMS,
} from '@/components/east-asian-food/EastAsianFoodSeoArticle';
import {
  getEastAsianFoodPack,
  toEastAsianFoodPublicPack,
} from '@/lib/dive/east-asian-food';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/east-asian-food-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'East Asian Food Krillion – Play East Asian Food Trivia Online',
  description:
    'Play East Asian Food Krillion — seven rounds of Japanese, Korean, Chinese, and Taiwanese food rarity. Name noodles, dumplings, street snacks, and ferments. Uncommon correct answers score more.',
  keywords: [
    'East Asian Food Krillion',
    'East Asian food game',
    'East Asian food quiz',
    'Japanese Korean Chinese food trivia',
    'Asian food rare answer',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'East Asian Food Krillion – Food Rarity Game',
    description:
      'Seven East Asian food prompts. Skip the first obvious dish. Free in your browser on KrillionPro.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'East Asian Food Krillion – Food Rarity Game',
    description: 'Regional East Asian food rarity dive — free, no account, browser only.',
  },
};

export default function EastAsianFoodKrillionPage() {
  const initialPack = toEastAsianFoodPublicPack(getEastAsianFoodPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: EAST_ASIAN_FOOD_FAQ_ITEMS.map((item) => ({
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
        <EastAsianFoodDiveGame initialPack={initialPack} />
        <EastAsianFoodSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
