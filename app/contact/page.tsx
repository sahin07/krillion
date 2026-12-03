import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LegalPageNav from '@/components/LegalPageNav';
import { bodyFont, displayFont } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'Contact | KrillionPro',
  description:
    'Contact KrillionPro about refused answers, bugs, Daily Dive, themed packs, privacy, or site feedback.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 bg-[#040816]">
        <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
          <p className={`${displayFont.className} text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300`}>
            Support
          </p>
          <h1 className={`${displayFont.className} mt-3 text-3xl font-bold text-white sm:text-4xl`}>
            Contact KrillionPro
          </h1>
          <p className={`${bodyFont.className} mt-4 text-base leading-relaxed text-slate-300`}>
            Questions about Daily Dive, Unlimited, Archive, themed packs, privacy, or the site?
            Email us — we read every message.
          </p>

          <div className="mt-8 rounded-2xl border border-[#67e8f9]/25 bg-[#07122b]/80 p-6">
            <p className={`${displayFont.className} text-sm font-semibold text-cyan-200`}>Email</p>
            <a
              href="mailto:hello@krillionpro.com"
              className={`${bodyFont.className} mt-2 inline-block text-lg font-semibold text-white hover:text-cyan-300`}
            >
              hello@krillionpro.com
            </a>
            <p className={`${bodyFont.className} mt-4 text-sm text-slate-400`}>
              For privacy requests, include “Privacy” in the subject line. KrillionPro is a small
              independent project, so replies can take a few business days.
            </p>
          </div>

          <div className={`${bodyFont.className} mt-8 space-y-3 text-base leading-relaxed text-slate-300`}>
            <h2 className={`${displayFont.className} text-xl font-bold text-white`}>What to write about</h2>
            <ul className="list-disc space-y-2 pl-5 text-slate-400">
              <li>
                <span className="text-slate-300">A correct answer was refused</span> — include the
                mode or page, the prompt, and exactly what you typed. Correct misses help us expand
                the bank.
              </li>
              <li>
                <span className="text-slate-300">A bug or a wrong accepted answer</span> — page URL,
                browser, and what happened.
              </li>
              <li>
                <span className="text-slate-300">Daily / Archive questions</span> — today’s dive,
                practice days, or anti-spoiler concerns on the{' '}
                <Link href="/krillion-archive" className="text-cyan-300 hover:underline">
                  Archive
                </Link>
                .
              </li>
              <li>
                <span className="text-slate-300">How the game works</span> — start with{' '}
                <Link href="/how-to-play-krillion" className="text-cyan-300 hover:underline">
                  How to play Krillion
                </Link>{' '}
                or the{' '}
                <Link href="/#krillion-guide" className="text-cyan-300 hover:underline">
                  homepage guide
                </Link>
                .
              </li>
              <li>
                Privacy questions — see the{' '}
                <Link href="/privacy" className="text-cyan-300 hover:underline">
                  Privacy Policy
                </Link>
                , or email us about any data request.
              </li>
              <li>
                Who we are — see{' '}
                <Link href="/about" className="text-cyan-300 hover:underline">
                  About KrillionPro
                </Link>{' '}
                and the{' '}
                <Link href="/terms" className="text-cyan-300 hover:underline">
                  Terms of Use
                </Link>
                .
              </li>
            </ul>
          </div>

          <LegalPageNav current="/contact" />
        </section>
      </main>
      <Footer />
    </div>
  );
}
