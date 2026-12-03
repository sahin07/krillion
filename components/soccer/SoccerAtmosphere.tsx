'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
const SOC_SCENE = '/soccer-1920.jpg';

const MOTES = [
  { left: '10%', delay: '0s', dur: '14s', size: 3 },
  { left: '28%', delay: '1.6s', dur: '16s', size: 2 },
  { left: '46%', delay: '0.8s', dur: '13s', size: 4 },
  { left: '62%', delay: '2.4s', dur: '15s', size: 2 },
  { left: '78%', delay: '1.2s', dur: '14s', size: 3 },
  { left: '90%', delay: '3s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed night pitch — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function SoccerAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#06140f]',
        className
      )}
    >
      {isPage ? (
        <div className="soc-kenburns absolute inset-[-10%]">
          <Image
            src={SOC_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="soc-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {MOTES.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="soc-particle absolute top-[-3%] rounded-full bg-emerald-100/85"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(110, 231, 183, 0.75)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#06140f]/55 via-transparent to-[#030a08]/82'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
