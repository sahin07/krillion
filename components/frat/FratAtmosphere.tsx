'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** Original campus night scene — no fraternity crests or university logos */
const FRAT_SCENE = '/frat-campus-bg.jpg';

const SPARKS = [
  { left: '11%', delay: '0s', dur: '14s', size: 3 },
  { left: '29%', delay: '1.5s', dur: '16s', size: 2 },
  { left: '47%', delay: '0.7s', dur: '13s', size: 4 },
  { left: '63%', delay: '2.2s', dur: '15s', size: 2 },
  { left: '79%', delay: '1.1s', dur: '14s', size: 3 },
  { left: '91%', delay: '2.8s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed varsity campus — deep purple / gold / cream / charcoal.
 * Original art only; not affiliated with any fraternity or university.
 */
export default function FratAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#17151D]',
        className
      )}
    >
      {isPage ? (
        <div className="frat-kenburns absolute inset-[-10%]">
          <Image
            src={FRAT_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="frat-scene-glow absolute inset-0" /> : null}

      {isPage ? (
        <div className="absolute inset-0">
          {SPARKS.map((p) => (
            <span
              key={`${p.left}-${p.delay}`}
              className="frat-spark absolute top-[-3%] rounded-full bg-amber-100/85"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDuration: p.dur,
                animationDelay: p.delay,
                boxShadow: '0 0 10px rgba(229, 185, 76, 0.75)',
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#211333]/55 via-transparent to-[#17151D]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
