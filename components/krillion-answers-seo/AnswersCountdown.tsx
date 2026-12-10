'use client';

import { useEffect, useState } from 'react';
import { bodyFont, pixelFont } from '@/lib/fonts';

function msUntilNextUtcMidnight(now = new Date()): number {
  const next = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
    0,
    0,
    0,
    0
  );
  return Math.max(0, next - now.getTime());
}

function split(ms: number) {
  const totalSec = Math.floor(ms / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { hours, minutes, seconds };
}

export default function AnswersCountdown() {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setRemaining(msUntilNextUtcMidnight());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const parts = split(remaining ?? 0);

  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <p
        className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
      >
        DAILY RESET
      </p>
      <h2
        className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
      >
        Next Krillion update in
      </h2>
      <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
        The Daily Dive board flips at 00:00 UTC. This countdown tracks the next
        reset.
      </p>

      <div className="mt-5 grid max-w-md grid-cols-3 gap-3">
        {(
          [
            ['Hours', parts.hours],
            ['Minutes', parts.minutes],
            ['Seconds', parts.seconds],
          ] as const
        ).map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-cyan-400/25 bg-cyan-400/10 px-3 py-4 text-center"
          >
            <p
              className={`${pixelFont.className} text-2xl text-white sm:text-3xl`}
            >
              {remaining === null ? '--' : String(value).padStart(2, '0')}
            </p>
            <p
              className={`${bodyFont.className} mt-2 text-xs font-semibold uppercase tracking-wide text-cyan-200/80`}
            >
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
