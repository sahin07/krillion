import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UnkrillionDiveGame from '@/components/unkrillion/UnkrillionDiveGame';
import UnkrillionSeoArticle, {
  UNKRILLION_FAQ_ITEMS,
} from '@/components/unkrillion/UnkrillionSeoArticle';
import { getUnkrillionPack, toUnkrillionPublicPack } from '@/lib/dive/unkrillion';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/unkrillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Unkrillion – Play the Unusual Answer Game Online',
  description:
    'Play Unkrillion, an exciting seven-round rare-answer challenge. Think beyond obvious answers, discover unusual possibilities, and earn points for your most unique responses.',
  keywords: [
    'Unkrillion',
    'Unkrillion Game',
    'Rare Answer Game',
    'Unusual Answer Challenge',
    'Online Trivia Game',
    'Unique Answer Game',
    'Rarity Challenge',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Unkrillion – Play the Unusual Answer Game Online',
    description:
      'Think beyond ordinary. Discover the unexpected — seven rounds of unusual valid answers.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unkrillion – Unusual Answer Game',
    description: 'Seven rounds. Forty-five seconds. Unusual valid answers score more.',
  },
};

export default function UnkrillionPage() {
  const initialPack = toUnkrillionPublicPack(getUnkrillionPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: UNKRILLION_FAQ_ITEMS.map((item) => ({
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
        <UnkrillionDiveGame initialPack={initialPack} />
        <UnkrillionSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
