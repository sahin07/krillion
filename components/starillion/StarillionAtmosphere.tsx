'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** Original neon arena scene — no Supercell / Brawl Stars logos or characters */
const ST_SCENE = '/starillion-arena-bg.jpg';

const SPARKS = [
  { left: '12%', delay: '0s', dur: '13s', size: 3 },
  { left: '30%', delay: '1.4s', dur: '15s', size: 2 },
  { left: '48%', delay: '0.7s', dur: '12s', size: 4 },
  { left: '64%', delay: '2.2s', dur: '14s', size: 2 },
  { left: '80%', delay: '1.1s', dur: '13s', size: 3 },
  { left: '92%', delay: '2.8s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed electric arena — cyan / purple / yellow neon mood.
 * Original abstract art only; no official Brawl Stars assets.
 */
export default function StarillionAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#070818]',
        className
      )}
    >
      {isPage ? (
        <div className="stl-kenburns absolute inset-[-10%]">
          <Image
            src={ST_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="stl-scene-glow absolute inset-0" /> : null}

      {isPage ? (
        <div className="absolute inset-0">
          {SPARKS.map((p) => (
            <span
              key={`${p.left}-${p.delay}`}
              className="stl-spark absolute top-[-3%] rounded-full bg-cyan-100/85"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDuration: p.dur,
                animationDelay: p.delay,
                boxShadow: '0 0 10px rgba(125, 211, 252, 0.75)',
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#070818]/45 via-transparent to-[#050510]/9'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
