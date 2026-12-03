'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
const HIST_SCENE = '/history-1920.jpg';

const MOTES = [
  { left: '10%', delay: '0s', dur: '14s', size: 3 },
  { left: '28%', delay: '1.5s', dur: '16s', size: 2 },
  { left: '46%', delay: '0.7s', dur: '13s', size: 4 },
  { left: '63%', delay: '2.2s', dur: '15s', size: 2 },
  { left: '77%', delay: '1.1s', dur: '14s', size: 3 },
  { left: '90%', delay: '2.8s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed chronicle archive — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function HistoryAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#1a120c]',
        className
      )}
    >
      {isPage ? (
        <div className="hist-kenburns absolute inset-[-10%]">
          <Image
            src={HIST_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="hist-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {MOTES.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="hist-particle absolute top-[-3%] rounded-full bg-amber-100/80"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(217, 119, 6, 0.75)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#1a120c]/45 via-transparent to-[#0e0a07]/78'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
