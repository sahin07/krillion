'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Intentionally plain — soft slate gradient only (no themed plate art).
 * Distinct from ocean / stadium / pitch modes while staying minimal.
 */
export default function PlainAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0b1220]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="pln-wash absolute inset-0" />
          <div className="pln-glow absolute inset-0" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#0b1220]/40 via-transparent to-[#060a12]/85'
            : 'bg-black/20'
        )}
      />
    </div>
  );
}
