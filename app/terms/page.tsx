import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegalPageNav from '@/components/LegalPageNav';
import { bodyFont, displayFont } from '@/lib/fonts';

const LAST_UPDATED = '2026-03-26';

export const metadata: Metadata = {
  title: 'Terms of Use | KrillionPro',
  description:
    'Terms of Use for KrillionPro — free rare-answer trivia games, fair play, content ownership, and contact.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-[#040816]">
        <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <p className={`${displayFont.className} text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300`}>
            Legal
          </p>
          <h1 className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}>
            Terms of Use
          </h1>
          <p className={`${bodyFont.className} mt-2 text-sm text-slate-500`}>
            Last updated: {LAST_UPDATED}
          </p>

          <div className={`${bodyFont.className} mt-8 space-y-6 text-base leading-relaxed text-slate-300`}>
            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Who runs this site</h2>
            <p>
              KrillionPro (
              <a href="https://krillionpro.com" className="text-cyan-300 hover:underline">
                krillionpro.com
              </a>
              ) is an independent, fan-friendly rare-answer trivia site. It is not affiliated with or
              endorsed by other games that use a similar name or format. By using the site you agree
              to these terms. If you do not agree, please do not use the site.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>The games</h2>
            <p>
              Games are free to play in your browser with no account required for the core modes
              (Daily Dive, Unlimited, Archive practice, and themed packs). We may change, pause, or
              retire prompts, packs, modes, or pages at any time. Scores and depth are for fun; they
              are not prizes, currency, or gambling. Answer banks and rarity tiers are curated and
              may be updated as we improve coverage.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Playing fair</h2>
            <p>Please do not:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>use bots, scripts, or automated tools to play, submit answers, or overload the API;</li>
              <li>enter hateful, sexual, threatening, or harassing text where a display name or answer is shown;</li>
              <li>try to break, overload, or bypass the security of the site or its scoring endpoints;</li>
              <li>copy prompt banks wholesale or pass the games off as your own product;</li>
              <li>use the site for illegal activity.</li>
            </ul>
            <p>
              We may remove content, reset local-facing boards where we control them, or block access
              when these rules are broken.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>
              Scores, Answers Today, and spoilers
            </h2>
            <p>
              Depth meters, rarity ranks, and local streaks are entertainment only — not prizes or
              transferable value. The shared Daily Dive is designed so friends can compare fair runs
              on the same UTC board. Spoiler sheets and answer indexes on KrillionPro (including
              Answers Today) are optional: use them after you have played if you want a ranked
              rundown. Automated harvesting of banks for republication still violates the fair-play
              rules above.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>What you submit</h2>
            <p>
              Answers you type are checked against curated answer lists so the game can return a
              rarity tier or a miss. Answers the game does not recognise may be reviewed by hand and
              added to a pack later. Optional display names used on a local Daily board stay on your
              device unless a future feature says otherwise. See the{' '}
              <Link href="/privacy" className="text-cyan-300 hover:underline">
                Privacy Policy
              </Link>{' '}
              for details.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Our content</h2>
            <p>
              Site design, original copy, UI, audio patterns we ship, and our curated game packs
              belong to KrillionPro or its licensors. You may share links and screenshots of your
              own results. Wholesale republication of prompt banks or claiming the site as your own
              is not allowed without permission.
            </p>
            <p>
              Themed packs that reference other franchises (for example Minecraft or Pokémon) are
              fan-made trivia for entertainment. They are not official products and are not
              affiliated with, endorsed by, or sponsored by those trademark owners.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>No warranty</h2>
            <p>
              The site is provided “as is,” without warranties of any kind. We work to keep games
              running and answers accurate, but we do not guarantee uninterrupted access, perfect
              bank coverage, or specific scores. To the fullest extent allowed by law, we are not
              liable for indirect or consequential damages from using the site.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Privacy</h2>
            <p>
              How information is handled is described in our{' '}
              <Link href="/privacy" className="text-cyan-300 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Changes and contact</h2>
            <p>
              We may update these terms; the date at the top shows the latest version. Questions:{' '}
              <a href="mailto:hello@krillionpro.com" className="text-cyan-300 hover:underline">
                hello@krillionpro.com
              </a>
              , the{' '}
              <Link href="/contact" className="text-cyan-300 hover:underline">
                contact page
              </Link>
              , or{' '}
              <Link href="/about" className="text-cyan-300 hover:underline">
                About
              </Link>
              .
            </p>

            <LegalPageNav current="/terms" />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
