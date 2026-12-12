'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Clever / lateral-thinking identity — deep navy, electric purple, yellow sparks.
 * Distinct from ocean cyan, Unkrillion lime, and doom neon fuchsia.
 */
export default function TooCleverAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0b1024]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="tck-wash absolute inset-0" />
          <div className="tck-glow absolute inset-0" />
          <div className="tck-maze absolute inset-0" />
          <span className="tck-spark absolute left-[18%] top-[38%] h-2 w-2 rounded-full bg-yellow-300/90" />
          <span className="tck-spark tck-spark-delay absolute right-[26%] top-[20%] h-2.5 w-2.5 rounded-full bg-fuchsia-300/80" />
          <span className="tck-spark tck-spark-delay2 absolute left-[58%] top-[72%] h-1.5 w-1.5 rounded-full bg-violet-200/90" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#1a1035]/45 via-transparent to-[#060814]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
