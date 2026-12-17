import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegalPageNav from '@/components/LegalPageNav';
import { bodyFont, displayFont } from '@/lib/fonts';

const LAST_UPDATED = '2026-03-26';

export const metadata: Metadata = {
  title: 'Privacy Policy | KrillionPro',
  description:
    'Privacy Policy for KrillionPro — what the games store in your browser, what answers are sent to our servers, and how we handle contact messages.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-[#040816]">
        <article className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <p className={`${displayFont.className} text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300`}>
            Legal
          </p>
          <h1 className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}>
            Privacy Policy
          </h1>
          <p className={`${bodyFont.className} mt-2 text-sm text-slate-500`}>
            Last updated: {LAST_UPDATED}
          </p>

          <div className={`${bodyFont.className} mt-8 space-y-6 text-base leading-relaxed text-slate-300`}>
            <p>
              KrillionPro (“we”, “us”) operates{' '}
              <a href="https://krillionpro.com" className="text-cyan-300 hover:underline">
                krillionpro.com
              </a>{' '}
              and related pages where you can play free browser games such as Daily Dive, Unlimited,
              Archive practice, and themed packs. You can play the core games without creating an
              account. This policy explains what the games store locally, what we receive on our
              servers, and how contact messages are handled.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>
              What the game stores in your browser
            </h2>
            <p>
              Progress that keeps Daily Dive fair on your device is saved in your browser’s local
              storage under keys that start with <code className="text-cyan-200">krillion.</code>{' '}
              That can include a display name for the local board, streak counts, today’s completion
              flag, and a short local leaderboard of scores on this device. Sound and music mute
              preferences may also be stored locally. This data stays on your device unless you
              clear site data; clearing it removes that logbook.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>
              What the game sends to our servers
            </h2>
            <p>
              When you submit an answer, the prompt identifier and the text you typed are sent to
              our judge API so the game can check the curated answer bank and return a rarity tier
              (or a miss). We use that request to score the dive and keep the game working. We do
              not require a login, and we do not build public player profiles from those submissions.
              Unrecognised answers may be reviewed later by hand when we expand a pack — they are
              not used to invent live “crowd rarity” scores.
            </p>
            <p>
              Like most websites, our hosting provider may see standard request metadata such as IP
              address, browser type, and the page or API route requested, in order to deliver and
              protect the site.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Cookies and similar tech</h2>
            <p>
              We use local storage (and may use cookies) for basic site function and preferences such
              as mute toggles. If analytics tooling is enabled, it may record aggregate page views,
              device type, approximate region, and similar usage signals so we can fix bugs and
              improve the games. You can control cookies through your browser settings; the games
              still work if you block non-essential cookies.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>How we use information</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>To operate and improve KrillionPro games, packs, and pages</li>
              <li>To score answers against curated banks and return rarity tiers</li>
              <li>To understand aggregate traffic and fix errors</li>
              <li>To respond to support or privacy requests you send us</li>
            </ul>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>
              What we do not do with your answers
            </h2>
            <p>
              Submitting “flamingo” or “Maddux” on a Daily Dive prompt is not used to build a public
              profile, sell advertising audiences, or invent live crowd-percentage rarity. Rarity
              tiers come from curated banks written for each pack. Unrecognised guesses may be
              reviewed later when we expand coverage — they are not streamed into a social feed.
            </p>
            <p>
              Optional Answers Today and archive pages are editorial/index products on this site.
              Playing a dive does not require visiting those pages, and clearing local storage on
              your device does not delete our curated banks (those are site content, not your
              personal data).
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Contact messages</h2>
            <p>
              If you email us, we receive the address and message you send (and any details you
              include about a refused answer, bug, or privacy request). We use that only to reply and
              improve the site.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Third parties</h2>
            <p>
              Hosting and any analytics partners process technical data under their own policies. We
              do not sell your personal information. Related pages:{' '}
              <Link href="/terms" className="text-cyan-300 hover:underline">
                Terms of Use
              </Link>
              ,{' '}
              <Link href="/about" className="text-cyan-300 hover:underline">
                About
              </Link>
              .
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Children</h2>
            <p>
              KrillionPro is a general-audience trivia site and is not directed at children under 13.
              We do not knowingly collect personal information from children under 13. If you believe
              a child provided such information, contact us and we will delete it.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Your choices</h2>
            <p>
              You may clear cookies and local storage in your browser (this also clears your local
              Daily Dive logbook), use browser privacy controls, or email us about data from a
              contact message. Games remain playable without an account.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Changes</h2>
            <p>
              We may update this policy; the date at the top shows the latest version. Continued use
              of the site after a change means you accept the updated policy.
            </p>

            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>Contact</h2>
            <p>
              Privacy questions:{' '}
              <Link href="/contact" className="text-cyan-300 hover:underline">
                Contact page
              </Link>{' '}
              or email{' '}
              <a href="mailto:hello@krillionpro.com" className="text-cyan-300 hover:underline">
                hello@krillionpro.com
              </a>
              . Put “Privacy” in the subject line for data requests. See also our{' '}
              <Link href="/terms" className="text-cyan-300 hover:underline">
                Terms of Use
              </Link>
              .
            </p>

            <LegalPageNav current="/privacy" />
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
