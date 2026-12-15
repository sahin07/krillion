'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** Curry feast scene — spice steam & warm kitchen light */
const CURRY_SCENE = '/curryillion-feast-bg.jpg';

const SPARKS = [
  { left: '11%', delay: '0s', dur: '14s', size: 3 },
  { left: '29%', delay: '1.5s', dur: '16s', size: 2 },
  { left: '47%', delay: '0.7s', dur: '13s', size: 4 },
  { left: '63%', delay: '2.2s', dur: '15s', size: 2 },
  { left: '79%', delay: '1.1s', dur: '14s', size: 3 },
  { left: '91%', delay: '2.8s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed curry feast — curry orange / chili red / turmeric / burgundy / cream.
 */
export default function CurryillionAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#35151B]',
        className
      )}
    >
      {isPage ? (
        <div className="cy-kenburns absolute inset-[-10%]">
          <Image
            src={CURRY_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="cy-scene-glow absolute inset-0" /> : null}

      {isPage ? (
        <div className="absolute inset-0">
          {SPARKS.map((p) => (
            <span
              key={`${p.left}-${p.delay}`}
              className="cy-spark absolute top-[-3%] rounded-full bg-[#FFF3DD]/90"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDuration: p.dur,
                animationDelay: p.delay,
                boxShadow: '0 0 10px rgba(231, 184, 63, 0.75)',
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#35151B]/55 via-transparent to-[#35151B]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
