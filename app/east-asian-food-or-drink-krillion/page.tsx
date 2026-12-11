import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import EastAsianFoodOrDrinkDiveGame from '@/components/east-asian-food-or-drink/EastAsianFoodOrDrinkDiveGame';
import EastAsianFoodOrDrinkSeoArticle, {
  EAST_ASIAN_FOOD_OR_DRINK_FAQ_ITEMS,
} from '@/components/east-asian-food-or-drink/EastAsianFoodOrDrinkSeoArticle';
import {
  getEastAsianFoodOrDrinkPack,
  toEastAsianFoodOrDrinkPublicPack,
} from '@/lib/dive/east-asian-food-or-drink';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/east-asian-food-or-drink-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'East Asian Food or Drink Krillion – Play the Rarity Game',
  description:
    'Play East Asian Food or Drink Krillion! Name Japanese, Chinese, Korean, and other East Asian foods and drinks. Find rare answers, earn points, and climb the leaderboard.',
  keywords: [
    'East Asian Food or Drink Krillion',
    'East Asian Food Game',
    'East Asian Food Quiz',
    'Asian Food or Drink Game',
    'East Asian Food Trivia',
    'Asian Drink Challenge',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'East Asian Food or Drink Krillion – Play the Rarity Game',
    description:
      'Name Japanese, Chinese, Korean, and Taiwanese foods and drinks. Uncommon valid answers score more across seven rounds.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'East Asian Food or Drink Krillion – Play the Rarity Game',
    description:
      'Can you name an East Asian food or drink that nobody else thinks of? Free in your browser.',
  },
};

export default function EastAsianFoodOrDrinkKrillionPage() {
  const initialPack = toEastAsianFoodOrDrinkPublicPack(getEastAsianFoodOrDrinkPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: EAST_ASIAN_FOOD_OR_DRINK_FAQ_ITEMS.map((item) => ({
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
        <EastAsianFoodOrDrinkDiveGame initialPack={initialPack} />
        <EastAsianFoodOrDrinkSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
