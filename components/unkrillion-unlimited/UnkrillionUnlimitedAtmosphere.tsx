'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

const UNKU_SCENE = '/unkrillion-unlimited-bg.jpg';

const SPARKS = [
  { left: '12%', delay: '0s', dur: '13s', size: 3 },
  { left: '30%', delay: '1.4s', dur: '15s', size: 2 },
  { left: '48%', delay: '0.7s', dur: '12s', size: 4 },
  { left: '64%', delay: '2.2s', dur: '14s', size: 2 },
  { left: '80%', delay: '1.1s', dur: '13s', size: 3 },
  { left: '92%', delay: '2.8s', dur: '16s', size: 2 },
] as const;

/**
 * Cosmic endless portal — deep purple / electric blue / gold / neon violet.
 * Original art only.
 */
export default function UnkrillionUnlimitedAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#100D1B]',
        className
      )}
    >
      {isPage ? (
        <div className="unku-kenburns absolute inset-[-10%]">
          <Image
            src={UNKU_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="unku-scene-glow absolute inset-0" /> : null}

      {isPage ? (
        <div className="absolute inset-0">
          {SPARKS.map((p) => (
            <span
              key={`${p.left}-${p.delay}`}
              className="unku-spark absolute top-[-3%] rounded-full bg-violet-200/85"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDuration: p.dur,
                animationDelay: p.delay,
                boxShadow: '0 0 10px rgba(168, 85, 247, 0.75)',
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#24113F]/50 via-transparent to-[#100D1B]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
