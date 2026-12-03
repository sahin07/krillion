import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GeographyDiveGame from '@/components/geography/GeographyDiveGame';
import GeographySeoArticle, { GEOGRAPHY_FAQ_ITEMS } from '@/components/geography/GeographySeoArticle';
import { getGeographyPack, toGeographyPublicPack } from '@/lib/dive/geography';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/geography-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Geography Krillion – Play the Geography Rarity Game Online',
  description:
    'Play Geography Krillion, a places-themed rare-answer challenge. Name countries, capitals, rivers, islands and landmarks — uncommon correct answers score higher across seven rounds.',
  keywords: [
    'Geography Krillion',
    'Geography Krillion game',
    'geography trivia game',
    'geography quiz online',
    'places rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Geography Krillion – Play the Geography Rarity Game Online',
    description:
      'Play Geography Krillion, a places-themed rare-answer challenge across countries, capitals, rivers, and landmarks.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Geography Krillion – Play the Geography Rarity Game Online',
    description: 'Think beyond the atlas. Discover rare places on KrillionPro.',
  },
};

export default function GeographyKrillionPage() {
  const initialPack = toGeographyPublicPack(getGeographyPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: GEOGRAPHY_FAQ_ITEMS.map((item) => ({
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
        <GeographyDiveGame initialPack={initialPack} />
        <GeographySeoArticle />
      </main>
      <Footer />
    </div>
  );
}
