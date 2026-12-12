'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Scripture rarity identity — deep burgundy, parchment grid, antique gold sparks.
 * Distinct from ocean cyan, Too Clever purple, and Unkrillion lime.
 */
export default function BibleAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#1a0c10]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="bible-wash absolute inset-0" />
          <div className="bible-glow absolute inset-0" />
          <div className="bible-parchment absolute inset-0" />
          <span className="bible-spark absolute left-[18%] top-[38%] h-2 w-2 rounded-full bg-amber-300/90" />
          <span className="bible-spark bible-spark-delay absolute right-[26%] top-[20%] h-2.5 w-2.5 rounded-full bg-rose-300/75" />
          <span className="bible-spark bible-spark-delay2 absolute left-[58%] top-[72%] h-1.5 w-1.5 rounded-full bg-yellow-200/85" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#3b1518]/45 via-transparent to-[#0c0708]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
