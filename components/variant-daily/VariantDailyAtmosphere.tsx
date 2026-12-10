'use client';

import { cn } from '@/lib/utils';

type Props = {
  variant?: 'page' | 'viewport';
  className?: string;
};

const ORBS = [
  { left: '12%', top: '18%', size: 180, color: 'rgba(45,212,191,0.18)', delay: '0s' },
  { left: '68%', top: '12%', size: 220, color: 'rgba(251,191,36,0.14)', delay: '1.4s' },
  { left: '42%', top: '58%', size: 260, color: 'rgba(56,189,248,0.12)', delay: '0.7s' },
] as const;

/**
 * Standalone Variant Daily backdrop — teal / amber card atmosphere, no themed IP art.
 */
export default function VariantDailyAtmosphere({
  variant = 'page',
  className,
}: Props) {
  const isPage = variant === 'page';

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden bg-[#061018]',
        className
      )}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(45,212,191,0.22), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 80%, rgba(251,191,36,0.12), transparent 50%), linear-gradient(165deg, #071820 0%, #0a1f2e 45%, #061018 100%)',
        }}
      />

      <div
        className="vdg-grid absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.35) 1px, transparent 1px)',
          backgroundSize: isPage ? '48px 48px' : '32px 32px',
        }}
      />

      {ORBS.map((o) => (
        <span
          key={`${o.left}-${o.top}`}
          className="vdg-orb absolute rounded-full blur-3xl"
          style={{
            left: o.left,
            top: o.top,
            width: o.size,
            height: o.size,
            background: o.color,
            animationDelay: o.delay,
          }}
        />
      ))}

      <div className="vdg-scan absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/50 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061018] to-transparent" />
    </div>
  );
}
