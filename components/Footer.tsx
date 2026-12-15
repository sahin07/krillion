import Link from 'next/link';
import { displayFont } from '@/lib/fonts';
import { PixelSquidLogo } from '@/components/PixelOceanArt';

/** Core play + hub entry points (competitor “Play Krillion” column) */
const PLAY_LINKS = [
  { label: 'Daily Dive', href: '/daily-challenge' },
  { label: 'Variant Daily Game', href: '/variant-daily-game' },
  { label: 'Unlimited Krillion', href: '/unlimited-krillion' },
  { label: 'Krillion Archive', href: '/krillion-archive' },
  { label: 'One in a Krillion', href: '/one-in-a-krillion' },
  { label: 'Noillirk / Reverse', href: '/reverse-krillion' },
  { label: 'Plain Game', href: '/plain-game' },
  { label: 'Long Shot Krillion', href: '/long-shot-krillion' },
  { label: 'Puffer Party', href: '/puffer-party-krillion' },
  { label: 'Doomscrolling Krillion', href: '/doomscrolling-krillion' },
  { label: 'Unkrillion', href: '/unkrillion' },
  { label: 'Unkrillion Unlimited', href: '/unkrillion-unlimited' },
  { label: 'Too Clever Krillion', href: '/too-clever-krillion' },
  { label: 'Bible Krillion', href: '/bible-krillion' },
  { label: 'UFC Krillion', href: '/ufc-krillion' },
  { label: 'Brawl Stars Krillion', href: '/brawl-stars-krillion' },
  { label: 'Starillion', href: '/starillion-brawl-stars' },
  { label: 'Frat Krillion', href: '/frat-krillion' },
  { label: 'Fortnite Krillion', href: '/fortnite-krillion' },
  { label: 'Hunger Games Krillion', href: '/hunger-games-krillion' },
  { label: 'Cosmillion', href: '/cosmillion' },
  { label: 'Categories', href: '/krillion-categories' },
  { label: 'Krillion Games', href: '/games' },
  { label: 'Leaderboards', href: '/leaderboards' },
] as const;

/** Themed packs (competitor “Variants” column) */
const VARIANT_LINKS = [
  { label: 'Minecraft Krillion', href: '/minecraft-krillion-game' },
  { label: 'Mineillion', href: '/mineillion' },
  { label: 'Pokémon Krillion', href: '/pokemon-krillion' },
  { label: 'Sports Krillion', href: '/sports-krillion' },
  { label: 'Basketball Krillion', href: '/basketball-krillion' },
  { label: 'NFL Krillion', href: '/nfl-krillion' },
  { label: 'Soccer Krillion', href: '/soccer-krillion' },
  { label: 'La Liga Krillion', href: '/la-liga-krillion' },
  { label: 'Premier League Krillion', href: '/premier-league-krillion' },
  { label: 'Champions League Krillion', href: '/champions-league-krillion' },
  { label: 'UFC Krillion', href: '/ufc-krillion' },
  { label: 'Brawl Stars Krillion', href: '/brawl-stars-krillion' },
  { label: 'Starillion', href: '/starillion-brawl-stars' },
  { label: 'Frat Krillion', href: '/frat-krillion' },
  { label: 'Gridiron Krillion', href: '/gridiron-krillion' },
  { label: 'Geography Krillion', href: '/geography-krillion' },
  { label: 'Countries Krillion', href: '/countries-krillion' },
  { label: 'Animal Krillion', href: '/krillion-animal' },
  { label: 'Zebra Krillion', href: '/zebra-krillion' },
  { label: 'Science Krillion', href: '/science-krillion' },
  { label: 'Medical Krillion', href: '/medical-krillion' },
  { label: 'Space Krillion', href: '/space-krillion' },
  { label: 'Movies Krillion', href: '/movies-krillion' },
  { label: 'Asian Food Krillion', href: '/asian-food-krillion' },
  { label: 'East Asian Food Krillion', href: '/east-asian-food-krillion' },
  { label: 'Food Krillion', href: '/food-krillion' },
  { label: 'History Krillion', href: '/history-krillion' },
  { label: 'Music Krillion', href: '/music-krillion' },
  { label: 'Wordplay Krillion', href: '/wordplay-krillion' },
  { label: 'Farflung', href: '/farflung' },
  { label: 'WonderHop', href: '/wonderhop' },
  { label: 'Great Ape Krillion', href: '/great-ape-krillion' },
  { label: 'Stranger Things Krillion', href: '/stranger-things-krillion' },
  { label: 'Deltarune Krillion', href: '/deltarune-krillion' },
  { label: 'Marvel Krillion', href: '/variant-marvel-krillion' },
  { label: 'Fortnite Krillion', href: '/fortnite-krillion' },
  { label: 'Hunger Games Krillion', href: '/hunger-games-krillion' },
  { label: 'Doomscrolling Krillion', href: '/doomscrolling-krillion' },
  { label: 'Unkrillion', href: '/unkrillion' },
  { label: 'Unkrillion Unlimited', href: '/unkrillion-unlimited' },
  { label: 'Too Clever Krillion', href: '/too-clever-krillion' },
  { label: 'Bible Krillion', href: '/bible-krillion' },
] as const;

/** Guides + SEO landings (competitor guide / spelling links) */
const EXPLORE_LINKS = [
  { label: 'How to Play', href: '/how-to-play-krillion' },
  { label: 'What is a Krillion?', href: '/what-is-a-krillion' },
  { label: 'Krillion Guide', href: '/#krillion-guide' },
  { label: 'Guides hub', href: '/guides' },
  { label: 'Answers today (no spoilers)', href: '/guides/answers-today' },
  { label: 'Krillion answers hub', href: '/krillion-answers' },
  { label: 'Krillion variants', href: '/krillion-variants' },
  { label: 'What is Too Clever in Krillion?', href: '/what-is-too-clever-in-krillion' },
  { label: 'Games like Krillion', href: '/games-like-krillion' },
  { label: 'Is Krillion AI?', href: '/is-krillion-ai' },
  { label: 'I am one in a krillion', href: '/i-am-one-in-a-krillion' },
  { label: 'Curryillion', href: '/curryillion' },
  { label: 'Footbillion', href: '/footbillion' },
  { label: 'Kegillion', href: '/kegillion' },
  { label: 'Fortnite Krillion', href: '/fortnite-krillion' },
  { label: 'Hunger Games Krillion', href: '/hunger-games-krillion' },
  { label: 'Christmas Krillion', href: '/christmas-krillion' },
  { label: 'Baseball Krillion', href: '/baseball-krillion' },
  { label: 'MLB Krillion', href: '/mlb-krillion' },
  { label: 'Medrare', href: '/medrare' },
  { label: 'Mineillion', href: '/mineillion' },
  { label: 'Pokekrillion', href: '/pokekrillion' },
  { label: 'Ocean Quahog', href: '/ocean-quahog' },
  { label: 'Opposite of Krillion', href: '/opposite-of-krillion' },
  { label: 'FAQ', href: '/#faq' },
] as const;

const HELP_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
] as const;

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3
        className={`${displayFont.className} text-xs font-semibold uppercase tracking-[0.16em] text-[#7dd3fc]`}
      >
        {title}
      </h3>
      <ul className={`${displayFont.className} mt-4 space-y-2.5 text-sm text-slate-400`}>
        {links.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <Link href={item.href} className="transition-colors hover:text-cyan-300">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-[#67e8f9]/20 bg-[#02060f] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link
              href="/"
              className={`${displayFont.className} inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-white transition-colors duration-150 hover:text-cyan-300`}
            >
              <PixelSquidLogo className="w-7" />
              <span>KrillionPro</span>
            </Link>
            <p className={`${displayFont.className} mt-4 max-w-sm text-sm leading-relaxed text-slate-400`}>
              Free rare-answer trivia in the browser. Daily Dive, Unlimited, Archive, and themed
              packs — uncommon correct answers sink deeper. No account required.
            </p>
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Play" links={PLAY_LINKS} />
          </div>

          <div className="lg:col-span-3">
            <FooterColumn title="Variants" links={VARIANT_LINKS} />
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Explore" links={EXPLORE_LINKS} />
          </div>

          <div className="lg:col-span-2">
            <FooterColumn title="Help & info" links={HELP_LINKS} />
          </div>
        </div>

        <div
          className={`${displayFont.className} mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#67e8f9]/15 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center`}
        >
          <p>© {new Date().getFullYear()} KrillionPro. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Legal quick links">
            <Link href="/privacy" className="transition-colors hover:text-cyan-300">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-cyan-300">
              Terms
            </Link>
            <Link href="/contact" className="transition-colors hover:text-cyan-300">
              Contact
            </Link>
            <Link href="/about" className="transition-colors hover:text-cyan-300">
              About
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
