'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
/** 1920×1080 sharpened plate — cache-bust filename */
const WH_SCENE = '/wonderhop-1920-v4.jpg';

const SPARKS = [
  { left: '12%', delay: '0s', dur: '14s', size: 3 },
  { left: '28%', delay: '1.6s', dur: '16s', size: 2 },
  { left: '45%', delay: '0.9s', dur: '13s', size: 4 },
  { left: '61%', delay: '2.5s', dur: '15s', size: 2 },
  { left: '74%', delay: '1.2s', dur: '14s', size: 3 },
  { left: '88%', delay: '3s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed WonderHop fantasy sky — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function WonderHopAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#1e3a5f]',
        className
      )}
    >
      {isPage ? (
        <div className="wh-kenburns absolute inset-[-10%]">
          <Image
            src={WH_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-[center_35%]"
          />
        </div>
      ) : null}

      {isPage ? <div className="wh-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {SPARKS.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="wh-spark absolute top-[-3%] rounded-full bg-amber-100/90"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(251, 191, 36, 0.85)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-sky-900/20 via-transparent to-[#0f172a]/65'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
