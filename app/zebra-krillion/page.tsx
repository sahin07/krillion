import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ZebraDiveGame from '@/components/zebra/ZebraDiveGame';
import ZebraSeoArticle, { ZEBRA_FAQ_ITEMS } from '@/components/zebra/ZebraSeoArticle';
import { getZebraPack, toZebraPublicPack } from '@/lib/dive/zebra';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/zebra-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Zebra Krillion – Play the Zebra Animal Challenge',
  description:
    'Play Zebra Krillion, an animal rarity challenge featuring zebras, wildlife, stripes, habitats, animal behavior, and fascinating zebra facts.',
  keywords: [
    'Zebra Krillion',
    'Zebra Game',
    'Zebra Quiz',
    'Zebra Trivia',
    'Animal Rarity Game',
    'Zebra Challenge',
    'zebra rarity game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Zebra Krillion – Play the Zebra Animal Challenge',
    description:
      'Think wild. Find the rare answer. Seven zebra rounds — species, stripes, and savanna wildlife.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zebra Krillion – Zebra Rarity Challenge',
    description: 'Find the rare zebra answer. Free on KrillionPro.',
  },
};

export default function ZebraKrillionPage() {
  const initialPack = toZebraPublicPack(getZebraPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ZEBRA_FAQ_ITEMS.map((item) => ({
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
        <ZebraDiveGame initialPack={initialPack} />
        <ZebraSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
