import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FratDiveGame from '@/components/frat/FratDiveGame';
import FratSeoArticle, { FRAT_FAQ_ITEMS } from '@/components/frat/FratSeoArticle';
import { getFratPack, toFratPublicPack } from '@/lib/dive/frat';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/frat-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Frat Krillion – Play the College Culture Rarity Game',
  description:
    'Play Frat Krillion, a college culture rarity game. Answer questions about fraternities, campus traditions, Greek life, and college experiences to discover rare answers.',
  keywords: [
    'Frat Krillion',
    'Fraternity Game',
    'College Culture Game',
    'Frat Quiz',
    'College Rarity Challenge',
    'Greek life quiz',
    'campus traditions game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Frat Krillion – College Culture Rarity Game',
    description:
      'Seven campus rounds. Think like a campus legend. Fan-made — not an official fraternity product.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frat Krillion – College Culture Rarity Game',
    description: 'Find the rare campus answer. Free on KrillionPro.',
  },
};

export default function FratKrillionPage() {
  const initialPack = toFratPublicPack(getFratPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FRAT_FAQ_ITEMS.map((item) => ({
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
        <FratDiveGame initialPack={initialPack} />
        <FratSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
