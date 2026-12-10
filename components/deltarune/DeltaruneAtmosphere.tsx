'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** Original Dark World plate — no official Deltarune art */
const DR_SCENE = '/deltarune-dark-world-1920.jpg';

const SPARKS = [
  { left: '8%', delay: '0s', dur: '12s', size: 3 },
  { left: '18%', delay: '2.1s', dur: '14s', size: 2 },
  { left: '31%', delay: '0.9s', dur: '11s', size: 4 },
  { left: '44%', delay: '3.4s', dur: '13s', size: 2 },
  { left: '57%', delay: '1.4s', dur: '12.5s', size: 3 },
  { left: '69%', delay: '4s', dur: '11.5s', size: 2 },
  { left: '81%', delay: '2.6s', dur: '14s', size: 3 },
  { left: '92%', delay: '0.5s', dur: '13s', size: 2 },
] as const;

const PORTALS = [
  { left: '22%', top: '28%', delay: '0s', dur: '5.2s' },
  { left: '68%', top: '18%', delay: '1.4s', dur: '6s' },
  { left: '78%', top: '42%', delay: '0.7s', dur: '4.8s' },
] as const;

/**
 * Purple Dark World atmosphere — original backdrop + portal motion.
 * No official sprites, logos, or music.
 */
export default function DeltaruneAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0a0614]',
        className
      )}
    >
      <div className="dr-kenburns absolute inset-[-8%]">
        <Image
          src={DR_SCENE}
          alt=""
          fill
          priority={priority}
          sizes={isPage ? '100vw' : '(max-width: 1152px) 100vw, 1152px'}
          className="object-cover object-[center_40%]"
        />
      </div>

      <div className="dr-portal-glow absolute inset-0" />
      <div className="dr-violet-wash absolute inset-0" />
      <div className="dr-fog absolute inset-x-0 bottom-0 h-[42%]" />

      <div className="absolute inset-0">
        {SPARKS.map((s) => (
          <span
            key={`${s.left}-${s.delay}`}
            className="dr-spark absolute top-[-4%] rounded-full bg-fuchsia-200/75"
            style={{
              left: s.left,
              width: s.size,
              height: s.size,
              animationDuration: s.dur,
              animationDelay: s.delay,
              boxShadow: '0 0 8px rgba(232, 121, 249, 0.85)',
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0">
        {PORTALS.map((p) => (
          <span
            key={`${p.left}-${p.top}`}
            className="dr-orb absolute h-3 w-3 rounded-full bg-cyan-300/80"
            style={{
              left: p.left,
              top: p.top,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 18px rgba(34, 211, 238, 0.75)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#0a0614]/60 via-[#0a0614]/35 to-[#0a0614]/90'
            : 'bg-gradient-to-b from-[#0a0614]/30 via-[#12081f]/35 to-[#0a0614]/75'
        )}
      />

      {isPage ? <div className="dr-scan absolute inset-0 opacity-25" /> : null}
    </div>
  );
}
