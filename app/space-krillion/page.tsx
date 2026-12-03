import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SpaceDiveGame from '@/components/space/SpaceDiveGame';
import SpaceSeoArticle, { SPACE_FAQ_ITEMS } from '@/components/space/SpaceSeoArticle';
import { getSpacePack, toSpacePublicPack } from '@/lib/dive/space';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/space-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Space Krillion – Play the Space Rarity Game Online',
  description:
    'Play Space Krillion, a space-themed rare-answer challenge. Name planets, probes, moons, rockets and galaxies — uncommon correct answers score higher across seven rounds.',
  keywords: [
    'Space Krillion',
    'Space Krillion game',
    'space trivia game',
    'space quiz online',
    'astronomy rare answer game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Space Krillion – Play the Space Rarity Game Online',
    description:
      'Play Space Krillion, a space-themed rare-answer challenge across planets, probes, rockets, and deep-space objects.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Space Krillion – Play the Space Rarity Game Online',
    description: 'Think beyond the first orbit. Discover rare space signals on KrillionPro.',
  },
};

export default function SpaceKrillionPage() {
  const initialPack = toSpacePublicPack(getSpacePack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SPACE_FAQ_ITEMS.map((item) => ({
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
        <SpaceDiveGame initialPack={initialPack} />
        <SpaceSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
