'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Hearth + snowfall energy — deep green, cranberry, soft gold orbs.
 * Original abstract look; no trademarked holiday character art.
 */
export default function ChristmasAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0a120e]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="xm-wash absolute inset-0" />
          <div className="xm-glow absolute inset-0" />
          <div className="xm-storm absolute left-1/2 top-[20%] h-[50%] w-[72%] max-w-3xl -translate-x-1/2 rounded-[2rem] border border-emerald-300/25" />
          <span className="xm-orb absolute left-[14%] top-[24%] h-20 w-20 rounded-full bg-rose-400/20 blur-2xl" />
          <span className="xm-orb xm-orb-delay absolute right-[12%] top-[36%] h-24 w-24 rounded-full bg-amber-300/20 blur-2xl" />
          <span className="xm-orb xm-orb-delay2 absolute left-[42%] bottom-[12%] h-16 w-16 rounded-full bg-emerald-400/20 blur-2xl" />
          <div className="xm-spark-row absolute inset-x-[10%] top-[55%] h-px opacity-60" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#1a2e22]/45 via-transparent to-[#070b09]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
