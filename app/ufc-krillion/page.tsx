import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UfcDiveGame from '@/components/ufc/UfcDiveGame';
import UfcSeoArticle, { UFC_FAQ_ITEMS } from '@/components/ufc/UfcSeoArticle';
import { getUfcPack, toUfcPublicPack } from '@/lib/dive/ufc';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/ufc-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'UFC Krillion – Play the MMA Rare Answer Game Online',
  description:
    'Play UFC Krillion, an MMA-themed rare-answer challenge. Test your knowledge of fighters, fighting styles, weight classes, techniques, and combat sports across seven rounds. Fan-made — not affiliated with UFC.',
  keywords: [
    'UFC Krillion',
    'MMA Trivia Game',
    'UFC Quiz Game',
    'MMA Rarity Game',
    'Mixed Martial Arts Trivia',
    'Fighter Trivia Challenge',
    'Combat Sports Game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'UFC Krillion – Play the MMA Rare Answer Game Online',
    description:
      'Fan-made MMA rare-answer challenge — seven rounds of styles, techniques, and fight-night knowledge.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UFC Krillion – MMA Rare Answer Game',
    description: 'Enter the cage. Think beyond the obvious. Fan-made on KrillionPro.',
  },
};

export default function UfcKrillionPage() {
  const initialPack = toUfcPublicPack(getUfcPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: UFC_FAQ_ITEMS.map((item) => ({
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
        <UfcDiveGame initialPack={initialPack} />
        <UfcSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
