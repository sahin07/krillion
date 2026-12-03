'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
const GEO_SCENE = '/geography-1920.jpg';

const PARTICLES = [
  { left: '10%', delay: '0s', dur: '14s', size: 3 },
  { left: '26%', delay: '1.6s', dur: '16s', size: 2 },
  { left: '44%', delay: '0.8s', dur: '13s', size: 4 },
  { left: '58%', delay: '2.2s', dur: '15s', size: 2 },
  { left: '74%', delay: '1.2s', dur: '14s', size: 3 },
  { left: '90%', delay: '2.7s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed cartography loft — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function GeographyAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0a1620]',
        className
      )}
    >
      {isPage ? (
        <div className="geo-kenburns absolute inset-[-10%]">
          <Image
            src={GEO_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="geo-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {PARTICLES.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="geo-particle absolute top-[-3%] rounded-full bg-teal-100/85"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(45, 212, 191, 0.8)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#0a1620]/40 via-transparent to-[#050c12]/75'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
