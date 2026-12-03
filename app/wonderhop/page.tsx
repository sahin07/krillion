import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WonderHopDiveGame from '@/components/wonderhop/WonderHopDiveGame';
import WonderHopSeoArticle, { WONDERHOP_FAQ_ITEMS } from '@/components/wonderhop/WonderHopSeoArticle';
import { getWonderhopPack, toWonderhopPublicPack } from '@/lib/dive/wonderhop';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/wonderhop';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'WonderHop – Play the Magical Rare Answer Game Online',
  description:
    'Play WonderHop, a magical seven-round rarity challenge. Discover unusual answers, explore a fantasy world, and earn points by finding the rarest answers.',
  keywords: [
    'WonderHop',
    'WonderHop Game',
    'WonderHop Online',
    'Fantasy Rarity Game',
    'Rare Answer Game',
    'Magical Adventure Game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'WonderHop – Play the Magical Rare Answer Game Online',
    description:
      'Magical seven-round rarity challenge — hop into the unknown and find the rare path.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WonderHop – Play the Magical Rare Answer Game Online',
    description: 'Hop into the unknown. Find the rare path!',
  },
};

export default function WonderHopPage() {
  const initialPack = toWonderhopPublicPack(getWonderhopPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: WONDERHOP_FAQ_ITEMS.map((item) => ({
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
        <WonderHopDiveGame initialPack={initialPack} />
        <WonderHopSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
