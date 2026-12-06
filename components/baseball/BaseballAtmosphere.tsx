'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** Night ballpark plate — original stock-style scene, no team logos */
const BB_SCENE = '/baseball-1920.jpg';

const MOTES = [
  { left: '10%', delay: '0s', dur: '14s', size: 3 },
  { left: '28%', delay: '1.6s', dur: '16s', size: 2 },
  { left: '46%', delay: '0.8s', dur: '13s', size: 4 },
  { left: '62%', delay: '2.4s', dur: '15s', size: 2 },
  { left: '78%', delay: '1.2s', dur: '14s', size: 3 },
  { left: '90%', delay: '3s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed night diamond — stadium lights + green infield energy.
 * No MLB / club logos.
 */
export default function BaseballAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#07120c]',
        className
      )}
    >
      {isPage ? (
        <div className="bb-kenburns absolute inset-[-10%]">
          <Image
            src={BB_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="bb-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {MOTES.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="bb-particle absolute top-[-3%] rounded-full bg-amber-100/80"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(252, 211, 77, 0.7)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#07120c]/50 via-transparent to-[#040a07]/88'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
