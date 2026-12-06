import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChristmasDiveGame from '@/components/christmas/ChristmasDiveGame';
import ChristmasSeoArticle, { CHRISTMAS_FAQ_ITEMS } from '@/components/christmas/ChristmasSeoArticle';
import { getChristmasPack, toChristmasPublicPack } from '@/lib/dive/christmas';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/christmas-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Christmas Krillion – Play the Holiday Rare-Answer Game Online',
  description:
    'Play Christmas Krillion free — seven rounds of festive rare-answer trivia about food, carols, traditions, and winter customs. Uncommon valid answers score more. Original seasonal mode on KrillionPro.',
  keywords: [
    'christmas krillion',
    'krillion christmas',
    'christmas krillion game',
    'christmas trivia',
    'holiday krillion',
    'christmas rare answer',
  ],
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Christmas Krillion – Holiday Rare-Answer Game',
    description:
      'Seven festive prompts. Skip the mall-default answers. Free in your browser on KrillionPro.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Christmas Krillion – Holiday Rare-Answer Game',
    description: 'Festive rare-answer dive — free, no account, browser only.',
  },
};

export default function ChristmasKrillionPage() {
  const initialPack = toChristmasPublicPack(getChristmasPack());
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: CHRISTMAS_FAQ_ITEMS.map((item) => ({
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
        <ChristmasDiveGame initialPack={initialPack} />
        <ChristmasSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
