import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PlainDiveGame from '@/components/plain/PlainDiveGame';
import PlainSeoArticle, { PLAIN_FAQ_ITEMS } from '@/components/plain/PlainSeoArticle';
import { getPlainPack, toPlainPublicPack } from '@/lib/dive/plain';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/plain-game';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Plain Game – Simple Classic Rare-Answer Dive | KrillionPro',
  description:
    'Play Plain Game, the simple classic rare-answer dive on KrillionPro. Seven general prompts, thirty seconds each — uncommon correct answers score higher. Also covers plane game searches.',
  keywords: [
    'Plain Game',
    'plain game',
    'plane game',
    'classic rare answer game',
    'simple Krillion dive',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Plain Game – Simple Classic Rare-Answer Dive',
    description:
      'Seven plain prompts, classic rarity tiers — think uncommon without the theme dressing.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Plain Game – Simple Classic Rare-Answer Dive',
    description: 'The plainest Krillion dive. Uncommon correct answers score more.',
  },
};

export default function PlainGamePage() {
  const initialPack = toPlainPublicPack(getPlainPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PLAIN_FAQ_ITEMS.map((item) => ({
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
        <PlainDiveGame initialPack={initialPack} />
        <PlainSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
