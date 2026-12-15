'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
  priority?: boolean;
};

/** Original voxel world collage — no Mojang / Microsoft / Minecraft logos */
const MIL_SCENE = '/mineillion-world-bg.png';

const SPARKS = [
  { left: '10%', delay: '0s', dur: '14s', size: 3 },
  { left: '28%', delay: '1.5s', dur: '16s', size: 2 },
  { left: '46%', delay: '0.8s', dur: '13s', size: 4 },
  { left: '62%', delay: '2.3s', dur: '15s', size: 2 },
  { left: '78%', delay: '1.1s', dur: '14s', size: 3 },
  { left: '90%', delay: '2.9s', dur: '16s', size: 2 },
] as const;

/**
 * Full-bleed voxel adventure — grass green / cave charcoal / diamond cyan.
 * Original art only; not official Minecraft textures or branding.
 */
export default function MineillionAtmosphere({
  variant = 'page',
  className,
  priority = false,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#0a1410]',
        className
      )}
    >
      {isPage ? (
        <div className="mil-kenburns absolute inset-[-10%]">
          <Image
            src={MIL_SCENE}
            alt=""
            fill
            priority={priority || isPage}
            sizes="100vw"
            className="object-cover object-[center_30%]"
          />
        </div>
      ) : null}

      {isPage ? <div className="mil-scene-glow absolute inset-0" /> : null}

      {isPage ? (
        <div className="absolute inset-0">
          {SPARKS.map((p) => (
            <span
              key={`${p.left}-${p.delay}`}
              className="mil-spark absolute top-[-3%] rounded-full bg-cyan-200/85"
              style={{
                left: p.left,
                width: p.size,
                height: p.size,
                animationDuration: p.dur,
                animationDelay: p.delay,
                boxShadow: '0 0 10px rgba(34, 211, 238, 0.75)',
              }}
            />
          ))}
        </div>
      ) : null}

      <div
        className={cn(
          'absolute inset-0',
          isPage
            ? 'bg-gradient-to-b from-[#0a1410]/40 via-transparent to-[#07110c]/92'
            : 'bg-black/25'
        )}
      />
    </div>
  );
}
