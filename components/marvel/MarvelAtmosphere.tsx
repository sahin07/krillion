'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** Original multiverse plate — no official Marvel art */
const MV_SCENE = '/marvel-multiverse-1920.jpg';

const SPARKS = [
  { left: '7%', delay: '0s', dur: '11s', size: 3 },
  { left: '19%', delay: '1.8s', dur: '13s', size: 2 },
  { left: '33%', delay: '0.7s', dur: '12s', size: 4 },
  { left: '48%', delay: '3.1s', dur: '14s', size: 2 },
  { left: '61%', delay: '1.2s', dur: '11.5s', size: 3 },
  { left: '74%', delay: '2.6s', dur: '13.5s', size: 2 },
  { left: '86%', delay: '0.4s', dur: '12s', size: 3 },
  { left: '94%', delay: '3.8s', dur: '14s', size: 2 },
] as const;

const PORTALS = [
  { left: '18%', top: '24%', delay: '0s', dur: '4.8s', color: 'rgba(239,68,68,0.85)' },
  { left: '52%', top: '16%', delay: '1.2s', dur: '5.6s', color: 'rgba(59,130,246,0.85)' },
  { left: '78%', top: '38%', delay: '0.6s', dur: '5.1s', color: 'rgba(168,85,247,0.9)' },
] as const;

/**
 * Cosmic multiverse atmosphere — original backdrop + portal energy.
 * No official logos, character art, or movie posters.
 */
export default function MarvelAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#05020c]',
        className
      )}
    >
      <div className="mv-kenburns absolute inset-[-8%]">
        <Image
          src={MV_SCENE}
          alt=""
          fill
          priority={priority}
          sizes={isPage ? '100vw' : '(max-width: 1152px) 100vw, 1152px'}
          className="object-cover object-[center_38%]"
        />
      </div>

      <div className="mv-portal-glow absolute inset-0" />
      <div className="mv-red-wash absolute inset-0" />
      <div className="mv-fog absolute inset-x-0 bottom-0 h-[42%]" />

      <div className="absolute inset-0">
        {SPARKS.map((s) => (
          <span
            key={`${s.left}-${s.delay}`}
            className="mv-spark absolute top-[-4%] rounded-full bg-red-200/80"
            style={{
              left: s.left,
              width: s.size,
              height: s.size,
              animationDuration: s.dur,
              animationDelay: s.delay,
              boxShadow: '0 0 8px rgba(96, 165, 250, 0.85)',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0">
        {PORTALS.map((p) => (
          <span
            key={`${p.left}-${p.top}`}
            className="mv-orb absolute h-3.5 w-3.5 rounded-full"
            style={{
              left: p.left,
              top: p.top,
              animationDuration: p.dur,
              animationDelay: p.delay,
              background: p.color,
              boxShadow: `0 0 22px ${p.color}`,
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#05020c]/62 via-[#05020c]/32 to-[#05020c]/92'
            : 'bg-gradient-to-b from-[#05020c]/28 via-[#12061a]/35 to-[#05020c]/78'
        )}
      />

      {isPage ? <div className="mv-scan absolute inset-0 opacity-22" /> : null}
    </div>
  );
}
