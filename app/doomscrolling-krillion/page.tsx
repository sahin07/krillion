import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DoomscrollDiveGame from '@/components/doomscroll/DoomscrollDiveGame';
import DoomscrollSeoArticle, {
  DOOMSCROLL_FAQ_ITEMS,
} from '@/components/doomscroll/DoomscrollSeoArticle';
import { getDoomscrollPack, toDoomscrollPublicPack } from '@/lib/dive/doomscroll';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/doomscrolling-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Doomscrolling Krillion – Play the Internet Rarity Challenge',
  description:
    'Play Doomscrolling Krillion, an internet-culture rarity challenge. Test your knowledge of memes, viral trends, online slang, and internet phenomena across seven rounds.',
  keywords: [
    'Doomscrolling Krillion',
    'Doomscrolling Game',
    'Internet Culture Game',
    'Meme Trivia Game',
    'Viral Trends Quiz',
    'Internet Rarity Game',
    'Online Culture Challenge',
    'Social Media Trivia',
    'doom scroll krillion',
    'doomscroll krillion game',
    'doomscrillion',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Doomscrolling Krillion – Play the Internet Rarity Challenge',
    description:
      'Seven internet-culture rounds. Keep scrolling. Think differently. Find the rare answer.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Doomscrolling Krillion – Internet Rarity Challenge',
    description:
      'Memes, slang, viral trends — uncommon valid answers score more. Free in the browser.',
  },
};

export default function DoomscrollingKrillionPage() {
  const initialPack = toDoomscrollPublicPack(getDoomscrollPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: DOOMSCROLL_FAQ_ITEMS.map((item) => ({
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
        <DoomscrollDiveGame initialPack={initialPack} />
        <DoomscrollSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
