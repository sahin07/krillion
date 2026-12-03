import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FoodDiveGame from '@/components/food/FoodDiveGame';
import FoodSeoArticle, { FOOD_FAQ_ITEMS } from '@/components/food/FoodSeoArticle';
import { getFoodPack, toFoodPublicPack } from '@/lib/dive/food';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/food-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Food Krillion – Play the Food Trivia Rarity Game Online',
  description:
    'Play Food Krillion, a food-and-drink rare-answer challenge. Name dishes, spices, cuisines and techniques — uncommon correct answers score higher across seven rounds.',
  keywords: [
    'Food Krillion',
    'Food Krillion game',
    'food trivia game',
    'cooking quiz online',
    'cuisine rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Food Krillion – Play the Food Trivia Rarity Game Online',
    description:
      'Play Food Krillion, a food-and-drink rare-answer challenge across dishes, spices, cuisines, and techniques.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Food Krillion – Play the Food Trivia Rarity Game Online',
    description: 'Think beyond the menu. Discover rare flavors on KrillionPro.',
  },
};

export default function FoodKrillionPage() {
  const initialPack = toFoodPublicPack(getFoodPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FOOD_FAQ_ITEMS.map((item) => ({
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
        <FoodDiveGame initialPack={initialPack} />
        <FoodSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
