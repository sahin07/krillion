'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Chaotic neon feed aesthetic — scrolling strips, glitch wash, notification orbs.
 * Distinct from ocean / jungle / stadium modes.
 */
export default function DoomscrollAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0a0614]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="doom-wash absolute inset-0" />
          <div className="doom-glow absolute inset-0" />
          <div className="doom-grid absolute inset-0 opacity-40" />
          <div className="doom-feed doom-feed-a absolute left-[-8%] top-0 h-[140%] w-16 sm:w-24" />
          <div className="doom-feed doom-feed-b absolute right-[-6%] top-[-10%] h-[150%] w-14 sm:w-20" />
          <div className="doom-feed doom-feed-c absolute left-[18%] top-[-20%] hidden h-[160%] w-12 md:block" />
          <span className="doom-notif absolute left-[12%] top-[18%] h-3 w-3 rounded-full bg-fuchsia-400/80" />
          <span className="doom-notif doom-notif-delay absolute right-[22%] top-[42%] h-2.5 w-2.5 rounded-full bg-cyan-300/70" />
          <span className="doom-notif doom-notif-delay2 absolute left-[40%] top-[68%] h-2 w-2 rounded-full bg-violet-300/80" />
          <div className="doom-glitch absolute inset-x-0 top-[28%] h-px opacity-70" />
          <div className="doom-glitch doom-glitch-2 absolute inset-x-0 top-[61%] h-px opacity-50" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#12081f]/50 via-transparent to-[#05030c]/90'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
