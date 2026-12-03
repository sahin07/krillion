import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CountriesDiveGame from '@/components/countries/CountriesDiveGame';
import CountriesSeoArticle, { COUNTRIES_FAQ_ITEMS } from '@/components/countries/CountriesSeoArticle';
import { getCountriesPack, toCountriesPublicPack } from '@/lib/dive/countries';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/countries-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Countries Krillion – Play the Countries Trivia Game Online',
  description:
    'Play Countries Krillion, a countries-only rare-answer challenge. Name nations by continent, letter, border, or island status — uncommon correct answers score higher across seven rounds.',
  keywords: [
    'Countries Krillion',
    'Countries Krillion game',
    'countries trivia game',
    'country quiz online',
    'world countries game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Countries Krillion – Play the Countries Trivia Game Online',
    description:
      'Play Countries Krillion, a countries-only rare-answer challenge across continents, borders, islands, and microstates.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Countries Krillion – Play the Countries Trivia Game Online',
    description: 'Think beyond the obvious flags. Discover rare nations on KrillionPro.',
  },
};

export default function CountriesKrillionPage() {
  const initialPack = toCountriesPublicPack(getCountriesPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: COUNTRIES_FAQ_ITEMS.map((item) => ({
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
        <CountriesDiveGame initialPack={initialPack} />
        <CountriesSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
