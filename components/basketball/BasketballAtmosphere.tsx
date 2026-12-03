'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
const BBK_SCENE = '/basketball-1920.jpg';

const MOTES = [
  { left: '11%', delay: '0s', dur: '13s', size: 3 },
  { left: '29%', delay: '1.5s', dur: '15s', size: 2 },
  { left: '47%', delay: '0.6s', dur: '12s', size: 4 },
  { left: '64%', delay: '2.1s', dur: '14s', size: 2 },
  { left: '79%', delay: '1.0s', dur: '13s', size: 3 },
  { left: '91%', delay: '2.7s', dur: '15s', size: 2 },
] as const;

/**
 * Full-bleed night arena court — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function BasketballAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0a0c14]',
        className
      )}
    >
      {isPage ? (
        <div className="bbk-kenburns absolute inset-[-10%]">
          <Image
            src={BBK_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="bbk-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {MOTES.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="bbk-particle absolute top-[-3%] rounded-full bg-orange-100/85"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(251, 146, 60, 0.8)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#0a0c14]/55 via-transparent to-[#05060c]/82'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
