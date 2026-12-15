import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UnkrillionUnlimitedDiveGame from '@/components/unkrillion-unlimited/UnkrillionUnlimitedDiveGame';
import UnkrillionUnlimitedSeoArticle, {
  UNKRILLION_UNLIMITED_FAQ_ITEMS,
} from '@/components/unkrillion-unlimited/UnkrillionUnlimitedSeoArticle';
import {
  getUnkrillionUnlimitedPack,
  toUnkrillionUnlimitedPublicPack,
} from '@/lib/dive/unkrillion-unlimited';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/unkrillion-unlimited';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Unkrillion Unlimited – Play the Endless Rarity Game',
  description:
    'Play Unkrillion Unlimited, an endless rare-answer challenge featuring unusual questions, creative thinking, and unexpected answers. How rare can your answers be?',
  keywords: [
    'Unkrillion Unlimited',
    'Unlimited Answer Game',
    'Endless Rarity Game',
    'Rare Answer Challenge',
    'Unusual Answer Game',
    'Unkrillion endless',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Unkrillion Unlimited – Endless Rare Answer Challenge',
    description:
      'No fixed ending. Shuffle through unusual questions. Beat your personal best on KrillionPro.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unkrillion Unlimited – Endless Rarity Game',
    description: 'No limits. No ordinary answers. Free endless rarity on KrillionPro.',
  },
};

export default function UnkrillionUnlimitedPage() {
  const initialPack = toUnkrillionUnlimitedPublicPack(getUnkrillionUnlimitedPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: UNKRILLION_UNLIMITED_FAQ_ITEMS.map((item) => ({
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
        <UnkrillionUnlimitedDiveGame initialPack={initialPack} />
        <UnkrillionUnlimitedSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
