import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FortniteDiveGame from '@/components/fortnite/FortniteDiveGame';
import FortniteSeoArticle, { FORTNITE_FAQ_ITEMS } from '@/components/fortnite/FortniteSeoArticle';
import { getFortnitePack, toFortnitePublicPack } from '@/lib/dive/fortnite';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/fortnite-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Fortnite Krillion – Play the Island Rarity Game Online',
  description:
    'Play Fortnite Krillion, a seven-round rare-answer challenge about weapons, POIs, modes, and mobility. Uncommon valid answers score more. Fan-made — not affiliated with Epic Games.',
  keywords: [
    'fortnite krillion',
    'fortnite krillion game',
    'krillion fortnite',
    'fortnite trivia',
    'fortnite rare answer',
    'fortnite quiz online',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Fortnite Krillion – Play the Island Rarity Game Online',
    description:
      'Fan-inspired Fortnite rare-answer challenge — seven rounds of weapons, POIs, and modes.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Fortnite Krillion – Island Rarity Game',
    description: 'Drop in. Find the rarest valid answer. Fan-made on KrillionPro.',
  },
};

export default function FortniteKrillionPage() {
  const initialPack = toFortnitePublicPack(getFortnitePack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FORTNITE_FAQ_ITEMS.map((item) => ({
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
        <FortniteDiveGame initialPack={initialPack} />
        <FortniteSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
