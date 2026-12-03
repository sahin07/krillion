'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/**
 * Unexpected / off-axis identity — deep slate, lime–amber sparks, tilted shards.
 * Distinct from ocean cyan, doom neon fuchsia, and stadium skins.
 */
export default function UnkrillionAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#07110c]',
        className
      )}
    >
      {isPage ? (
        <>
          <div className="unk-wash absolute inset-0" />
          <div className="unk-glow absolute inset-0" />
          <div className="unk-shard unk-shard-a absolute left-[8%] top-[12%] h-40 w-24 sm:h-56 sm:w-32" />
          <div className="unk-shard unk-shard-b absolute right-[10%] top-[28%] h-48 w-20 sm:h-64 sm:w-28" />
          <div className="unk-shard unk-shard-c absolute left-[35%] bottom-[8%] hidden h-36 w-28 md:block" />
          <span className="unk-spark absolute left-[20%] top-[40%] h-2 w-2 rounded-full bg-lime-300/90" />
          <span className="unk-spark unk-spark-delay absolute right-[28%] top-[22%] h-2.5 w-2.5 rounded-full bg-amber-300/80" />
          <span className="unk-spark unk-spark-delay2 absolute left-[55%] top-[70%] h-1.5 w-1.5 rounded-full bg-teal-200/90" />
        </>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#0a1a12]/45 via-transparent to-[#040a08]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
