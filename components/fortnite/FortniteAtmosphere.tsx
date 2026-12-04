'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Storm-circle energy — indigo storm wash, sky cyan, soft violet orbs.
 * Original abstract look; no official Fortnite art or logos.
 */
export default function FortniteAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#07101c]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="fn-wash absolute inset-0" />
          <div className="fn-glow absolute inset-0" />
          <div className="fn-storm absolute left-1/2 top-[20%] h-[50%] w-[72%] max-w-3xl -translate-x-1/2 rounded-[2rem] border border-sky-300/25" />
          <span className="fn-orb absolute left-[14%] top-[24%] h-20 w-20 rounded-full bg-sky-300/20 blur-2xl" />
          <span className="fn-orb fn-orb-delay absolute right-[12%] top-[36%] h-24 w-24 rounded-full bg-sky-400/20 blur-2xl" />
          <span className="fn-orb fn-orb-delay2 absolute left-[42%] bottom-[12%] h-16 w-16 rounded-full bg-violet-400/20 blur-2xl" />
          <div className="fn-spark-row absolute inset-x-[10%] top-[55%] h-px opacity-60" />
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
