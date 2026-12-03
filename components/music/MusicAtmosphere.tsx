'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
const MUS_SCENE = '/music-1920.jpg';

const NOTES = [
  { left: '11%', delay: '0s', dur: '13s', size: 3 },
  { left: '27%', delay: '1.4s', dur: '15s', size: 2 },
  { left: '44%', delay: '0.7s', dur: '12s', size: 4 },
  { left: '62%', delay: '2.3s', dur: '14s', size: 2 },
  { left: '78%', delay: '1.0s', dur: '13s', size: 3 },
  { left: '91%', delay: '2.7s', dur: '15s', size: 2 },
] as const;

/**
 * Full-bleed conservatory loft — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function MusicAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#120816]',
        className
      )}
    >
      {isPage ? (
        <div className="mus-kenburns absolute inset-[-10%]">
          <Image
            src={MUS_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="mus-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {NOTES.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="mus-particle absolute top-[-3%] rounded-full bg-violet-100/85"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(196, 181, 253, 0.8)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#120816]/45 via-transparent to-[#08040c]/78'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
