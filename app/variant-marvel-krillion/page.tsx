import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MarvelDiveGame from '@/components/marvel/MarvelDiveGame';
import MarvelSeoArticle, { MARVEL_FAQ_ITEMS } from '@/components/marvel/MarvelSeoArticle';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/variant-marvel-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'variant marvel krillion – Play the Marvel Trivia Game Online',
  description:
    'Play Marvel Krillion, a seven-round superhero rarity challenge. Test your knowledge of heroes, villains, powers, teams, locations, and Marvel history.',
  keywords: [
    'Marvel Krillion',
    'variant marvel krillion',
    'Marvel Quiz',
    'Marvel Trivia Game',
    'Marvel Characters Quiz',
    'Superhero Quiz',
    'Marvel Questions',
    'variant game marvel',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'variant marvel krillion – Play the Marvel Trivia Game Online',
    description:
      'Seven-round superhero rarity challenge — heroes, villains, powers, teams, locations, and history. Unofficial fan-made on KrillionPro.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'variant marvel krillion – Marvel Trivia Game',
    description: 'Enter the Multiverse. Discover the rare answer. Free on KrillionPro.',
  },
};

export default function VariantMarvelKrillionPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MARVEL_FAQ_ITEMS.map((item) => ({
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
        <MarvelDiveGame />
        <MarvelSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
