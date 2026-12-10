import { bodyFont, pixelFont } from '@/lib/fonts';
import {
  ANSWERS_TIER_DISPLAY_ORDER,
  ANSWERS_TIER_META,
} from '@/lib/krillion-answers-seo/types';

const MEANING: Record<string, string> = {
  one_in_a_krillion: 'Rarest accepted pick — almost nobody finds it (1,000m).',
  deep_cut: 'Genuinely obscure. Most players never think of it (850m).',
  rare: 'Uncommon but reachable if you dig past the first idea (600m).',
  schooler: 'Solid mid-band answer — common enough to be safe (300m).',
  too_clever: 'Clever-but-common trap. Feels smart, scores shallow (150m).',
  plankton: 'Everyone’s first reflex. Lowest points (100m).',
};

export default function AnswersScoringTable() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <p
        className={`${pixelFont.className} text-[8px] tracking-wider text-cyan-400`}
      >
        SCORING
      </p>
      <h2
        className={`${bodyFont.className} mt-1 text-xl font-bold text-white sm:text-2xl`}
      >
        How Krillion scoring works
      </h2>
      <p className={`${bodyFont.className} mt-2 max-w-3xl text-sm leading-relaxed text-slate-400`}>
        Each Daily Dive prompt is open-ended. Any valid answer lands, but rarer
        answers earn more points and sink your diver deeper. Use this ladder when
        reading the tier lists above.
      </p>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-white/10">
        <table className={`${bodyFont.className} w-full min-w-[28rem] text-left text-sm`}>
          <thead className="bg-white/5 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <th className="px-3 py-3 font-semibold">Tier</th>
              <th className="px-3 py-3 font-semibold">Points</th>
              <th className="px-3 py-3 font-semibold">Meaning</th>
            </tr>
          </thead>
          <tbody>
            {ANSWERS_TIER_DISPLAY_ORDER.map((id) => {
              const meta = ANSWERS_TIER_META[id];
              return (
                <tr key={id} className="border-t border-white/10">
                  <td className="px-3 py-3 font-semibold text-white">{meta.label}</td>
                  <td className="px-3 py-3 text-cyan-300">{meta.points}</td>
                  <td className="px-3 py-3 text-slate-400">{MEANING[id]}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
