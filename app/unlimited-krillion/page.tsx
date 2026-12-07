import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import UnlimitedDiveGame from '@/components/dive/UnlimitedDiveGame';
import UnlimitedSeoArticle, { UNLIMITED_FAQ_ITEMS } from '@/components/dive/UnlimitedSeoArticle';
import { SITE_CONFIG } from '@/lib/site-data';

const PAGE_PATH = '/unlimited-krillion';
const PAGE_URL = `${SITE_CONFIG.url}${PAGE_PATH}`;

export const metadata: Metadata = {
  title: 'Unlimited Krillion Free · Endless & Infinite Practice Game | KrillionPro',
  description:
    'Play Unlimited Krillion free — the Krillion unlimited game for endless / infinite practice. Six prompts, 20 seconds each, no account, no daily wait. Also searched as infinite Krillion, Krillion endless, and “Krillion but endless.” Rare answers sink deeper on KrillionPro.',
  keywords: [
    'unlimited krillion',
    'krillion unlimited',
    'krillion unlimited game',
    'krillion unlimited free',
    'infinite krillion',
    'krillion endless',
    'krillion but endless',
    'endless krillion',
    'krillion free',
    'krillion practice',
    'free krillion game',
    'krillion unlimited online',
  ],
  alternates: {
    canonical: PAGE_PATH,
  },
  openGraph: {
    type: 'website',
    url: PAGE_URL,
    siteName: SITE_CONFIG.name,
    title: 'Unlimited Krillion — free endless practice',
    description:
      'Krillion unlimited free online: endless / infinite practice dives, no account. Six prompts · rare answers dig deeper.',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Unlimited Krillion free · endless practice',
    description:
      'Infinite Krillion / Krillion endless practice — free in the browser, no account required.',
  },
};

export default function UnlimitedKrillionPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: UNLIMITED_FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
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
        <UnlimitedDiveGame />
        <UnlimitedSeoArticle />
      </main>
      <Footer />
    </div>
  );
}
