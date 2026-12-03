'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
const SPC_SCENE = '/space-1920.jpg';

const STARS = [
  { left: '8%', delay: '0s', dur: '14s', size: 2 },
  { left: '22%', delay: '1.5s', dur: '16s', size: 3 },
  { left: '41%', delay: '0.6s', dur: '13s', size: 2 },
  { left: '57%', delay: '2.1s', dur: '15s', size: 3 },
  { left: '73%', delay: '1.0s', dur: '14s', size: 2 },
  { left: '89%', delay: '2.6s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed deep-space observatory — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function SpaceAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#05061a]',
        className
      )}
    >
      {isPage ? (
        <div className="spc-kenburns absolute inset-[-10%]">
          <Image
            src={SPC_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="spc-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {STARS.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="spc-particle absolute top-[-3%] rounded-full bg-violet-100/90"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(167, 139, 250, 0.85)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#05061a]/45 via-transparent to-[#02030f]/78'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
