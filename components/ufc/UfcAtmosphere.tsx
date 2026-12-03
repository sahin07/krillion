'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Fight-night cage atmosphere — dark canvas, fence mesh, red/amber spots.
 * No official logos or trademarked brand marks.
 */
export default function UfcAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0c0606]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="ufc-wash absolute inset-0" />
          <div className="ufc-glow absolute inset-0" />
          <div className="ufc-mesh absolute inset-0 opacity-30" />
          <div className="ufc-cage-ring absolute left-1/2 top-[18%] h-[55%] w-[70%] max-w-3xl -translate-x-1/2 rounded-[28%] border border-red-400/25" />
          <span className="ufc-spot absolute left-[18%] top-[22%] h-24 w-24 rounded-full bg-amber-400/10 blur-2xl" />
          <span className="ufc-spot ufc-spot-delay absolute right-[16%] top-[30%] h-28 w-28 rounded-full bg-red-500/15 blur-2xl" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#1a0808]/50 via-transparent to-[#070303]/92'
            : 'bg-black/30'
        )}
      />
    </div>
  );
}
