'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** Savanna zebra scene — stripes & golden grassland light */
const ZEBRA_SCENE = '/zebra-plains-bg.jpg';

const SPARKS = [
  { left: '11%', delay: '0s', dur: '14s', size: 3 },
  { left: '29%', delay: '1.5s', dur: '16s', size: 2 },
  { left: '47%', delay: '0.7s', dur: '13s', size: 4 },
  { left: '63%', delay: '2.2s', dur: '15s', size: 2 },
  { left: '79%', delay: '1.1s', dur: '14s', size: 3 },
  { left: '91%', delay: '2.8s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed savanna — zebra black / white / savanna gold / grass green.
 */
export default function ZebraAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#202020]',
        className
      )}
    >
      {isPage ? (
        <div className="zb-kenburns absolute inset-[-10%]">
          <Image
            src={ZEBRA_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="zb-scene-glow absolute inset-0" /> : null}

      {isPage ? (
        <div className="absolute inset-0">
          {SPARKS.map((p) => (
            <span
              key={`${p.left}-${p.delay}`}
              className="zb-spark absolute top-[-3%] rounded-full bg-white/90"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDuration: p.dur,
                animationDelay: p.delay,
                boxShadow: '0 0 10px rgba(217, 164, 65, 0.75)',
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#171717]/55 via-transparent to-[#202020]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
