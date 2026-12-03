'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
const GRD_SCENE = '/gridiron-1920.jpg';

const MOTES = [
  { left: '12%', delay: '0s', dur: '13s', size: 3 },
  { left: '30%', delay: '1.4s', dur: '15s', size: 2 },
  { left: '48%', delay: '0.7s', dur: '12s', size: 4 },
  { left: '65%', delay: '2.2s', dur: '14s', size: 2 },
  { left: '80%', delay: '1.1s', dur: '13s', size: 3 },
  { left: '92%', delay: '2.8s', dur: '15s', size: 2 },
] as const;

/**
 * Full-bleed night stadium — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function GridironAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#071018]',
        className
      )}
    >
      {isPage ? (
        <div className="grd-kenburns absolute inset-[-10%]">
          <Image
            src={GRD_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="grd-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {MOTES.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="grd-particle absolute top-[-3%] rounded-full bg-amber-100/85"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(250, 204, 21, 0.8)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#071018]/50 via-transparent to-[#040a10]/80'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
