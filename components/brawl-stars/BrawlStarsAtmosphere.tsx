'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Bright arena energy — sunny yellow, sky cyan, soft violet orbs.
 * Original abstract look; no official Brawl Stars art or logos.
 */
export default function BrawlStarsAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0a1020]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="bs-wash absolute inset-0" />
          <div className="bs-glow absolute inset-0" />
          <div className="bs-arena absolute left-1/2 top-[20%] h-[50%] w-[72%] max-w-3xl -translate-x-1/2 rounded-[2rem] border border-yellow-300/25" />
          <span className="bs-orb absolute left-[14%] top-[24%] h-20 w-20 rounded-full bg-yellow-300/20 blur-2xl" />
          <span className="bs-orb bs-orb-delay absolute right-[12%] top-[36%] h-24 w-24 rounded-full bg-sky-400/20 blur-2xl" />
          <span className="bs-orb bs-orb-delay2 absolute left-[42%] bottom-[12%] h-16 w-16 rounded-full bg-violet-400/20 blur-2xl" />
          <div className="bs-spark-row absolute inset-x-[10%] top-[55%] h-px opacity-60" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#122038]/45 via-transparent to-[#070b14]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
