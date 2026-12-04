'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Arena-embers energy — ember rose wash, amber glow, soft ash orbs.
 * Original abstract look; no official Hunger Games art or logos.
 */
export default function HungerGamesAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#14080a]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="hg-wash absolute inset-0" />
          <div className="hg-glow absolute inset-0" />
          <div className="hg-arena absolute left-1/2 top-[20%] h-[50%] w-[72%] max-w-3xl -translate-x-1/2 rounded-[2rem] border border-rose-300/25" />
          <span className="hg-orb absolute left-[14%] top-[24%] h-20 w-20 rounded-full bg-rose-300/20 blur-2xl" />
          <span className="hg-orb hg-orb-delay absolute right-[12%] top-[36%] h-24 w-24 rounded-full bg-amber-400/20 blur-2xl" />
          <span className="hg-orb hg-orb-delay2 absolute left-[42%] bottom-[12%] h-16 w-16 rounded-full bg-rose-400/15 blur-2xl" />
          <div className="hg-spark-row absolute inset-x-[10%] top-[55%] h-px opacity-60" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#2a1216]/45 via-transparent to-[#0f0708]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
