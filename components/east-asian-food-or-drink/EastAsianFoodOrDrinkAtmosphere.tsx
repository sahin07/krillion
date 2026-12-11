'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** 1920×1080 plate — cover-scaled for responsive full-bleed */
const FOOD_SCENE = '/food-1920.jpg';

const MOTES = [
  { left: '12%', delay: '0s', dur: '13s', size: 3 },
  { left: '29%', delay: '1.4s', dur: '15s', size: 2 },
  { left: '47%', delay: '0.8s', dur: '12s', size: 4 },
  { left: '64%', delay: '2.3s', dur: '14s', size: 2 },
  { left: '79%', delay: '1.1s', dur: '13s', size: 3 },
  { left: '92%', delay: '2.7s', dur: '15s', size: 2 },
] as const;

/**
 * Full-bleed East Asian food-or-drink atmosphere — scene on the page layer only
 * (HUD floats on top; no second boxed copy of the art).
 */
export default function EastAsianFoodOrDrinkAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#1a140c]',
        className
      )}
    >
      {isPage ? (
        <div className="food-kenburns absolute inset-[-10%]">
          <Image
            src={FOOD_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ) : null}

      {isPage ? <div className="food-glow absolute inset-0" /> : null}

      <div className="absolute inset-0">
        {MOTES.map((p) => (
          <span
            key={`${p.left}-${p.delay}`}
            className="food-particle absolute top-[-3%] rounded-full bg-lime-100/85"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.dur,
              animationDelay: p.delay,
              boxShadow: '0 0 10px rgba(163, 230, 53, 0.75)',
            }}
          />
        ))}
      </div>

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#1a140c]/45 via-transparent to-[#0f0b07]/78'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
