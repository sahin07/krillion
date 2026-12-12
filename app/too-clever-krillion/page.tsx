import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TooCleverDiveGame from '@/components/too-clever/TooCleverDiveGame';
import TooCleverSeoArticle, {
  TCK_FAQ_ITEMS,
} from '@/components/too-clever/TooCleverSeoArticle';
import { getTckPack, toTckPublicPack } from '@/lib/dive/too-clever';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/too-clever-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Too Clever Krillion – Play the Clever Thinking Game',
  description:
    'Think differently in Too Clever Krillion! Solve tricky questions, discover unusual answers, earn rarity points, and prove you are clever enough to beat the challenge.',
  keywords: [
    'Too Clever Krillion',
    'Clever Thinking Game',
    'Brain Challenge Game',
    'Lateral Thinking Game',
    'Clever Answer Game',
    'Thinking Quiz',
    'riddle game',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Too Clever Krillion – Play the Clever Thinking Game',
    description:
      'Think smarter. Answer differently. Seven lateral-thinking rounds with rarity scoring.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Too Clever Krillion – Clever Thinking Game',
    description: 'Seven rounds. Forty-five seconds. Riddles that reward uncommon valid answers.',
  },
};

export default function TooCleverKrillionPage() {
  const initialPack = toTckPublicPack(getTckPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: TCK_FAQ_ITEMS.map((item) => ({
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
        <TooCleverDiveGame initialPack={initialPack} />
        <TooCleverSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
