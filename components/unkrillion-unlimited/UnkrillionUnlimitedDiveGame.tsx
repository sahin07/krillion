'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { Music, Timer, Volume2, VolumeX } from 'lucide-react';
import GamePageIntro from '@/components/game/GamePageIntro';
import UnkrillionUnlimitedAtmosphere from '@/components/unkrillion-unlimited/UnkrillionUnlimitedAtmosphere';
import { useDiveAudio } from '@/hooks/useDiveAudio';
import { bodyFont, pixelFont } from '@/lib/fonts';
import { applyResult, createEmptyRun } from '@/lib/dive/engine';
import {
  UNKU_CONFIG,
  UNKU_TIER_LABELS,
  rareAnswerBonus,
  unkuMeterFromTier,
  streakBonus,
  unkuRankForRun,
  shufflePromptOrder,
  reshuffleAvoidingRecent,
  readPersonalBest,
  writePersonalBest,
  type UnkuPersonalBest,
} from '@/lib/dive/unkrillion-unlimited';
import type { DivePhase, DiveRun, PromptResult, PublicDivePack, TierId } from '@/lib/dive/types';
import { cn } from '@/lib/utils';

type BonusBreakdown = {
  base: number;
  rareBonus: number;
  streakBonus: number;
  streakLength: number;
};

function HudChip({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'unku-hud-chip bg-black/70 px-4 py-2 backdrop-blur-sm sm:px-5 sm:py-2.5',
        className
      )}
    >
      {children}
    </div>
  );
}

function RarityMeter({ tier }: { tier: TierId | null }) {
  const fill = unkuMeterFromTier(tier);
  const pct = Math.round(fill * 100);
  return (
    <div className="unku-meter-frame flex flex-col items-center gap-2.5 bg-black/65 px-3 py-3.5 backdrop-blur-sm">
      <div className="relative h-40 w-3.5">
        <span
          aria-hidden="true"
          className="absolute -left-[11px] z-10 h-0 w-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-violet-200 drop-shadow-[0_0_4px_rgba(196,181,253,0.85)] transition-[bottom] duration-500"
          style={{ bottom: `calc(${Math.max(pct, 4)}% - 5px)` }}
        />
        <div className="relative h-full w-full overflow-hidden rounded-sm bg-black/80">
          <div
            className="absolute bottom-0 left-0 right-0 transition-[height] duration-500"
            style={{
              height: `${pct}%`,
              background:
                'linear-gradient(to top, #ef4444, #f97316, #eab308, #22c55e, #376BFF, #A855F7)',
            }}
          />
        </div>
      </div>
      <p
        className={`${pixelFont.className} max-w-[5.5rem] text-center text-[7px] leading-tight text-white`}
      >
        {tier ? UNKU_TIER_LABELS[tier] : 'Rarity Meter'}
      </p>
    </div>
  );
}

type Props = {
  initialPack: PublicDivePack;
};

function emptyRunFromPack(pack: PublicDivePack): DiveRun {
  return createEmptyRun({
    id: pack.id,
    title: pack.title,
    diveNumber: pack.diveNumber,
    prompts: [],
  });
}

function bestTierAmong(results: PromptResult[]): TierId | null {
  const order: TierId[] = [
    'plankton',
    'too_clever',
    'schooler',
    'rare',
    'deep_cut',
    'one_in_a_krillion',
  ];
  let best: TierId | null = null;
  let bestIdx = -1;
  for (const r of results) {
    if (!r.tier) continue;
    const idx = order.indexOf(r.tier);
    if (idx > bestIdx) {
      bestIdx = idx;
      best = r.tier;
    }
  }
  return best;
}

export default function UnkrillionUnlimitedDiveGame({ initialPack }: Props) {
  const [publicPack, setPublicPack] = useState<PublicDivePack>(initialPack);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [personalBest, setPersonalBest] = useState<UnkuPersonalBest | null>(null);

  const [phase, setPhase] = useState<DivePhase>('lobby');
  const [run, setRun] = useState<DiveRun>(() => emptyRunFromPack(initialPack));
  const [order, setOrder] = useState<string[]>(() =>
    shufflePromptOrder(initialPack.prompts.map((p) => p.id))
  );
  const [orderCursor, setOrderCursor] = useState(0);
  const [challengeNumber, setChallengeNumber] = useState(1);
  const [answer, setAnswer] = useState('');
  const [secondsLeft, setSecondsLeft] = useState<number>(
    initialPack.promptSeconds ?? UNKU_CONFIG.promptSeconds
  );
  const [lastResult, setLastResult] = useState<PromptResult | null>(null);
  const [lastBonus, setLastBonus] = useState<BonusBreakdown | null>(null);
  const [hitStreak, setHitStreak] = useState(0);
  const [peakStreak, setPeakStreak] = useState(0);
  const [meterTier, setMeterTier] = useState<TierId | null>(null);
  const [processing, setProcessing] = useState(false);
  const [confirmQuit, setConfirmQuit] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const lockedRef = useRef(false);
  const playedIdsRef = useRef<string[]>([]);

  const audio = useDiveAudio();
  const playing = phase === 'prompt' || phase === 'result' || phase === 'summary';

  const promptSeconds = publicPack.promptSeconds ?? UNKU_CONFIG.promptSeconds;
  const currentPromptId = order[orderCursor] ?? publicPack.prompts[0]?.id;
  const currentPrompt = publicPack.prompts.find((p) => p.id === currentPromptId);
  const finalRank = unkuRankForRun(run.score);
  const bestRarity = bestTierAmong(run.results);

  useEffect(() => {
    setPersonalBest(readPersonalBest());
  }, []);

  const resetToLobby = useCallback((pack: PublicDivePack) => {
    setPublicPack(pack);
    setRun(emptyRunFromPack(pack));
    setOrder(shufflePromptOrder(pack.prompts.map((p) => p.id)));
    setOrderCursor(0);
    setChallengeNumber(1);
    setPhase('lobby');
    setAnswer('');
    setLastResult(null);
    setLastBonus(null);
    setHitStreak(0);
    setPeakStreak(0);
    setMeterTier(null);
    setConfirmQuit(false);
    lockedRef.current = false;
    playedIdsRef.current = [];
    setLoadError(null);
  }, []);

  const loadPack = useCallback(async () => {
    try {
      const res = await fetch('/api/dive/unkrillion-unlimited');
      if (!res.ok) throw new Error('load failed');
      const data = (await res.json()) as { pack: PublicDivePack };
      resetToLobby(data.pack);
    } catch {
      resetToLobby(initialPack);
      setLoadError(null);
    }
  }, [initialPack, resetToLobby]);

  const beginChallenge = async () => {
    if (!publicPack) return;
    await audio.unlock();
    audio.sfxDive();
    void audio.startMusic();
    const shuffled = shufflePromptOrder(publicPack.prompts.map((p) => p.id));
    setRun(
      createEmptyRun({
        id: publicPack.id,
        title: publicPack.title,
        diveNumber: publicPack.diveNumber,
        prompts: [],
      })
    );
    setOrder(shuffled);
    setOrderCursor(0);
    setChallengeNumber(1);
    setAnswer('');
    setLastResult(null);
    setLastBonus(null);
    setHitStreak(0);
    setPeakStreak(0);
    setMeterTier(null);
    setConfirmQuit(false);
    lockedRef.current = false;
    playedIdsRef.current = [];
    setSecondsLeft(promptSeconds);
    setPhase('prompt');
  };

  const startNextPrompt = useCallback(() => {
    setAnswer('');
    setSecondsLeft(promptSeconds);
    setProcessing(false);
    lockedRef.current = false;
    setLastResult(null);
    setLastBonus(null);
    setConfirmQuit(false);
    setPhase('prompt');
  }, [promptSeconds]);

  const resolvePrompt = useCallback(
    async (submitted: string | null, timedOut: boolean, passed = false) => {
      if (lockedRef.current || !publicPack || !currentPrompt) return;
      lockedRef.current = true;
      setProcessing(true);
      audio.sfxClick();

      let baseResult: PromptResult;

      if (passed) {
        baseResult = {
          promptId: currentPrompt.id,
          prompt: currentPrompt.prompt,
          submitted: null,
          acceptedLabel: null,
          tier: null,
          tierLabel: null,
          points: 0,
          timedOut: false,
        };
      } else {
        try {
          const res = await fetch('/api/dive/judge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              packId: publicPack.id,
              promptId: currentPrompt.id,
              answer: submitted,
              timedOut,
            }),
          });
          if (!res.ok) throw new Error('judge failed');
          const data = (await res.json()) as { result: PromptResult };
          baseResult = data.result;
        } catch {
          baseResult = {
            promptId: currentPrompt.id,
            prompt: currentPrompt.prompt,
            submitted: submitted?.trim() || null,
            acceptedLabel: null,
            tier: null,
            tierLabel: null,
            points: 0,
            timedOut,
          };
        }
      }

      const base = baseResult.points;
      let nextStreak = 0;
      let sBonus = 0;
      let rBonus = 0;
      const tier = baseResult.tier;

      if (base > 0 && tier) {
        nextStreak = hitStreak + 1;
        sBonus = streakBonus(nextStreak);
        rBonus = rareAnswerBonus(base);
        baseResult = {
          ...baseResult,
          tierLabel: UNKU_TIER_LABELS[tier],
        };
      } else {
        nextStreak = 0;
      }

      const totalPoints = base + rBonus + sBonus;
      const result: PromptResult = { ...baseResult, points: totalPoints };

      if (totalPoints > 0) audio.sfxHit();
      else audio.sfxMiss();

      playedIdsRef.current = [...playedIdsRef.current, currentPrompt.id];

      window.setTimeout(() => {
        setHitStreak(nextStreak);
        setPeakStreak((p) => Math.max(p, nextStreak));
        setMeterTier(tier);
        setLastBonus({
          base,
          rareBonus: rBonus,
          streakBonus: sBonus,
          streakLength: nextStreak,
        });
        setLastResult(result);
        setRun((prev) => applyResult(prev, result));
        setProcessing(false);
        setPhase('result');
      }, 350);
    },
    [publicPack, currentPrompt, audio, hitStreak]
  );

  const onSubmit = () => {
    if (!answer.trim() || processing || phase !== 'prompt') return;
    void resolvePrompt(answer, false);
  };

  const onPass = () => {
    if (processing || phase !== 'prompt') return;
    void resolvePrompt(null, false, true);
  };

  const endRun = () => {
    audio.sfxClick();
    const best = writePersonalBest({
      score: run.score,
      challenges: run.results.length,
      updatedAt: new Date().toISOString(),
    });
    setPersonalBest(best);
    setConfirmQuit(false);
    setPhase('summary');
  };

  const onContinue = () => {
    audio.sfxClick();
    const allIds = publicPack.prompts.map((p) => p.id);
    let nextCursor = orderCursor + 1;
    let nextOrder = order;

    if (nextCursor >= nextOrder.length) {
      nextOrder = reshuffleAvoidingRecent(allIds, playedIdsRef.current);
      nextCursor = 0;
      setOrder(nextOrder);
    }

    setOrderCursor(nextCursor);
    setChallengeNumber((n) => n + 1);
    startNextPrompt();
  };

  const quitToLobby = () => {
    audio.sfxClick();
    setConfirmQuit(false);
    if (run.results.length > 0) {
      endRun();
      return;
    }
    setPhase('lobby');
    setAnswer('');
    setLastResult(null);
    setLastBonus(null);
    lockedRef.current = false;
  };

  const playAgain = () => {
    audio.sfxClick();
    void beginChallenge();
  };

  useEffect(() => {
    if (phase !== 'prompt' || processing) return;
    if (secondsLeft <= 0) {
      void resolvePrompt(answer, true);
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [phase, secondsLeft, processing, resolvePrompt, answer]);

  useEffect(() => {
    if (phase === 'prompt') {
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => window.clearTimeout(t);
    }
  }, [phase, challengeNumber]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const challengeLabel = String(challengeNumber).padStart(2, '0');

  if (loadError) {
    return (
      <div className="relative flex min-h-[40vh] flex-col items-center justify-center gap-4 bg-[#100D1B] px-4 py-20">
        <UnkrillionUnlimitedAtmosphere variant="page" priority />
        <p className={`${bodyFont.className} relative z-10 text-slate-100`}>{loadError}</p>
        <button
          type="button"
          onClick={() => void loadPack()}
          className={`${bodyFont.className} relative z-10 rounded-xl border border-violet-400/50 px-4 py-2 text-violet-100`}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div
      id="unku-play"
      className="relative isolate min-h-[100svh] scroll-mt-20 bg-[#100D1B] text-white"
    >
      <UnkrillionUnlimitedAtmosphere variant="page" priority />

      <div className="relative z-10">
        <GamePageIntro
          tone="minecraft"
          activeId="unkrillion-unlimited"
          title="Play Unkrillion Unlimited – The Endless Rare Answer Challenge"
          description="No limits. No ordinary answers — keep going until you End Run. Fan-made endless rarity on KrillionPro."
        />

        <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
          <div className="relative min-h-[32rem] sm:min-h-[36rem]">
            {playing && (
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-3 pt-3 sm:px-5 sm:pt-4">
                <HudChip>
                  <p
                    className={`${pixelFont.className} text-[9px] tracking-wide text-white sm:text-[10px]`}
                  >
                    Challenge {challengeLabel}
                  </p>
                </HudChip>

                <HudChip>
                  <p
                    className={cn(
                      `${pixelFont.className} flex items-center gap-1.5 text-[9px] tracking-wide tabular-nums text-white sm:text-[10px]`,
                      secondsLeft <= 5 && 'text-amber-300'
                    )}
                  >
                    <Timer className="h-3.5 w-3.5 shrink-0 opacity-90" aria-hidden="true" />
                    {mm}:{ss}
                  </p>
                </HudChip>

                <div className="flex items-center gap-2">
                  <HudChip>
                    <p
                      className={`${pixelFont.className} text-[9px] tracking-wide text-white sm:text-[10px]`}
                    >
                      Score: <span className="text-amber-300">{run.score}</span>
                    </p>
                  </HudChip>
                  <button
                    type="button"
                    aria-label={audio.soundOn ? 'Mute sound' : 'Unmute sound'}
                    onClick={() => {
                      audio.setSoundOn(!audio.soundOn);
                      audio.sfxClick();
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/40 bg-black/55 text-white hover:border-violet-300/70"
                  >
                    {audio.soundOn ? (
                      <Volume2 className="h-4 w-4" />
                    ) : (
                      <VolumeX className="h-4 w-4 text-slate-400" />
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label={audio.musicOn ? 'Mute music' : 'Unmute music'}
                    onClick={() => audio.setMusicEnabled(!audio.musicOn)}
                    className={cn(
                      'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/40 bg-black/55 hover:border-violet-300/50',
                      audio.musicOn ? 'text-amber-200' : 'text-slate-400'
                    )}
                  >
                    <Music className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!confirmQuit) {
                        setConfirmQuit(true);
                        audio.sfxClick();
                        return;
                      }
                      quitToLobby();
                    }}
                    className={`${pixelFont.className} inline-flex h-9 items-center rounded-lg border border-violet-400/40 bg-black/55 px-2.5 text-[7px] text-white hover:border-violet-300/60`}
                  >
                    {confirmQuit ? 'END?' : 'END'}
                  </button>
                </div>
              </div>
            )}

            <div className="relative z-10 flex min-h-[28rem] flex-col px-4 pb-4 sm:min-h-[32rem] sm:px-6">
              {phase === 'lobby' && (
                <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-12 text-center">
                  <div className="unku-question-card w-full max-w-xl rounded-md px-6 py-10 backdrop-blur-md sm:px-10">
                    <p
                      className={`${pixelFont.className} text-[8px] tracking-[0.18em] text-violet-300`}
                    >
                      UNKRILLION UNLIMITED
                    </p>
                    <h2
                      className={`${pixelFont.className} mt-3 text-[clamp(1.1rem,3.8vw,1.85rem)] leading-tight text-white [text-shadow:3px_0_0_#376BFF,-2px_0_0_#F5C451,0_0_28px_rgba(168,85,247,0.4)]`}
                    >
                      NO LIMITS. NO ORDINARY ANSWERS.
                    </h2>
                    <p
                      className={`${bodyFont.className} mt-4 text-sm leading-relaxed text-slate-200 sm:text-base`}
                    >
                      Endless challenges across many categories. Continue as long as you want —
                      then End Run for your rank.
                    </p>
                    {personalBest ? (
                      <p className={`${bodyFont.className} mt-3 text-sm text-amber-200`}>
                        Personal best:{' '}
                        <strong>
                          {personalBest.score} pts · {personalBest.challenges} challenges
                        </strong>
                      </p>
                    ) : null}
                    <dl className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2">
                      {[
                        { label: 'Mode', value: 'Endless' },
                        { label: 'Seconds', value: String(UNKU_CONFIG.promptSeconds) },
                        { label: 'Goal', value: 'Rarity' },
                      ].map((stat) => (
                        <div key={stat.label} className="unku-hud-chip bg-black/50 px-2 py-3">
                          <dt
                            className={`${bodyFont.className} text-[10px] font-semibold uppercase tracking-wide text-slate-400`}
                          >
                            {stat.label}
                          </dt>
                          <dd className={`${pixelFont.className} mt-1 text-sm text-amber-200`}>
                            {stat.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => void beginChallenge()}
                        className={`${bodyFont.className} unku-submit-pill inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-b from-amber-200 via-blue-500 to-violet-800 px-10 py-3.5 text-base font-bold text-white`}
                      >
                        Play Unlimited
                      </button>
                      <a
                        href="#unku-how"
                        className={`${bodyFont.className} inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-black/45 px-6 text-sm font-semibold text-slate-100 hover:border-violet-300/60`}
                      >
                        How to Play
                      </a>
                    </div>
                    <div className="mt-4 flex justify-center gap-2">
                      <button
                        type="button"
                        aria-label="Toggle sound"
                        onClick={() => audio.setSoundOn(!audio.soundOn)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/40"
                      >
                        {audio.soundOn ? (
                          <Volume2 className="h-4 w-4" />
                        ) : (
                          <VolumeX className="h-4 w-4" />
                        )}
                      </button>
                      <button
                        type="button"
                        aria-label="Toggle music"
                        onClick={() => audio.setMusicEnabled(!audio.musicOn)}
                        className={cn(
                          'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-black/40',
                          audio.musicOn ? 'text-amber-200' : 'text-slate-400'
                        )}
                      >
                        <Music className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {phase === 'prompt' && currentPrompt && (
                <div className="relative z-10 grid flex-1 grid-cols-[auto_1fr] items-center gap-3 py-5 sm:gap-5 sm:py-8">
                  <div className="flex flex-col items-center gap-2 self-center pl-1 sm:pl-2">
                    <RarityMeter tier={meterTier} />
                    {hitStreak > 1 ? (
                      <p
                        className={`${bodyFont.className} text-[10px] font-bold uppercase tracking-wide text-amber-200`}
                      >
                        Streak ×{hitStreak}
                      </p>
                    ) : null}
                  </div>

                  <div className="flex flex-col items-center justify-center gap-4 pr-1 sm:pr-4">
                    <div className="unku-question-card w-full max-w-xl rounded-md px-5 py-8 text-center backdrop-blur-sm sm:px-8 sm:py-10">
                      <h2
                        className={`${pixelFont.className} text-[clamp(1rem,3.5vw,1.45rem)] leading-snug text-white`}
                      >
                        {currentPrompt.prompt}
                      </h2>
                    </div>

                    <form
                      className="flex w-full max-w-xl flex-col items-center gap-3"
                      onSubmit={(e) => {
                        e.preventDefault();
                        onSubmit();
                      }}
                    >
                      <input
                        ref={inputRef}
                        type="text"
                        value={answer}
                        onChange={(e) => setAnswer(e.target.value)}
                        disabled={processing}
                        placeholder="Type your answer..."
                        aria-label="Your answer"
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        className={`${bodyFont.className} unku-answer-field min-h-12 w-full rounded-full bg-black/70 px-5 text-base text-white outline-none placeholder:italic placeholder:text-slate-400 focus:ring-2 focus:ring-violet-300/40`}
                      />
                      <div className="flex w-full max-w-md items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={onPass}
                          disabled={processing}
                          className={`${bodyFont.className} min-h-11 rounded-full border border-white/20 bg-black/45 px-5 text-sm font-bold text-slate-200 disabled:opacity-40`}
                        >
                          Pass
                        </button>
                        <button
                          type="submit"
                          disabled={!answer.trim() || processing}
                          className={`${bodyFont.className} unku-submit-pill min-h-12 flex-1 rounded-full bg-gradient-to-b from-amber-200 via-blue-500 to-violet-800 px-8 text-base font-bold text-white disabled:opacity-40`}
                        >
                          {processing ? '…' : 'Submit Answer'}
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {phase === 'result' && lastResult && (
                <div className="grid flex-1 grid-cols-[auto_1fr] items-center gap-3 py-8 sm:gap-5">
                  <div className="pl-1 sm:pl-2">
                    <RarityMeter tier={meterTier} />
                  </div>
                  <div className="flex flex-col items-center justify-center pr-2 text-center sm:pr-4">
                    <div className="unku-question-card w-full max-w-lg rounded-md px-6 py-8 backdrop-blur-sm">
                      {lastResult.points > 0 ? (
                        <>
                          <p
                            className={`${bodyFont.className} text-xs font-bold uppercase tracking-[0.18em] text-violet-300`}
                          >
                            {lastResult.tierLabel}
                          </p>
                          <h2
                            className={`${pixelFont.className} mt-3 text-[clamp(1.2rem,4vw,1.85rem)] text-white`}
                          >
                            {lastResult.acceptedLabel}
                          </h2>
                          <p
                            className={`${bodyFont.className} mt-3 text-xl font-bold text-amber-300`}
                          >
                            +{lastResult.points} PTS
                          </p>
                          {lastBonus &&
                          (lastBonus.rareBonus > 0 || lastBonus.streakBonus > 0) ? (
                            <p className={`${bodyFont.className} mt-2 text-xs text-slate-400`}>
                              base {lastBonus.base}
                              {lastBonus.rareBonus > 0
                                ? ` · rare +${lastBonus.rareBonus}`
                                : ''}
                              {lastBonus.streakBonus > 0
                                ? ` · streak ×${lastBonus.streakLength} +${lastBonus.streakBonus}`
                                : ''}
                            </p>
                          ) : null}
                        </>
                      ) : (
                        <>
                          <h2
                            className={`${pixelFont.className} text-[clamp(1.1rem,3.5vw,1.6rem)] text-slate-200`}
                          >
                            Nothing landed
                          </h2>
                          <p
                            className={`${bodyFont.className} mt-3 text-lg font-bold text-slate-400`}
                          >
                            +0 PTS
                          </p>
                          <p className={`${bodyFont.className} mt-2 text-sm text-slate-500`}>
                            {lastResult.timedOut
                              ? 'The countdown won. Streak reset.'
                              : 'That answer did not catch. Streak reset.'}
                          </p>
                        </>
                      )}
                    </div>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={onContinue}
                        className={`${bodyFont.className} unku-submit-pill inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-b from-amber-200 via-blue-500 to-violet-800 px-8 text-base font-bold text-white`}
                      >
                        Continue
                      </button>
                      <button
                        type="button"
                        onClick={endRun}
                        className={`${bodyFont.className} inline-flex min-h-12 items-center justify-center rounded-full border border-white/25 bg-black/45 px-6 text-sm font-semibold text-slate-100 hover:border-violet-300/60`}
                      >
                        End Run
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {phase === 'summary' && (
                <div className="flex flex-1 flex-col py-6">
                  <div className="text-center">
                    <p
                      className={`${pixelFont.className} text-[8px] tracking-[0.18em] text-violet-300`}
                    >
                      Run complete
                    </p>
                    <h2
                      className={`${pixelFont.className} mt-2 text-[clamp(1.1rem,3.5vw,1.6rem)] leading-tight text-white [text-shadow:3px_0_0_#376BFF,-2px_0_0_#F5C451]`}
                    >
                      {finalRank.title}
                    </h2>
                    <p className={`${bodyFont.className} mt-2 text-sm text-slate-300`}>
                      {finalRank.blurb}
                    </p>
                    <p className={`${bodyFont.className} mt-4 text-lg`}>
                      <span className="font-bold text-amber-300">{run.score} pts</span>
                      <span className="text-slate-500"> · </span>
                      <span className="text-violet-200">
                        {run.results.length} challenge{run.results.length === 1 ? '' : 's'}
                      </span>
                    </p>
                    <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                      Best rarity:{' '}
                      {bestRarity ? UNKU_TIER_LABELS[bestRarity] : '—'}
                      {peakStreak > 1 ? ` · Peak streak ×${peakStreak}` : ''}
                    </p>
                    {personalBest ? (
                      <p className={`${bodyFont.className} mt-2 text-sm text-amber-200/90`}>
                        Personal best: {personalBest.score} pts · {personalBest.challenges}{' '}
                        challenges
                      </p>
                    ) : null}
                  </div>

                  <ul className="mt-6 max-h-[36vh] space-y-2 overflow-y-auto pr-1">
                    {run.results.map((r, i) => (
                      <li
                        key={`${r.promptId}-${i}`}
                        className="border border-white/10 bg-black/50 px-3 py-2.5 text-left [clip-path:polygon(1%_0,99%_0,100%_18%,100%_82%,99%_100%,1%_100%,0_82%,0_18%)]"
                      >
                        <p
                          className={`${bodyFont.className} text-[10px] font-bold uppercase tracking-wide text-slate-500`}
                        >
                          Challenge {String(i + 1).padStart(2, '0')}
                        </p>
                        <p
                          className={`${bodyFont.className} mt-1 text-sm font-medium text-slate-200`}
                        >
                          {r.prompt}
                        </p>
                        <p className={`${bodyFont.className} mt-1 text-sm text-slate-400`}>
                          {r.acceptedLabel ? (
                            <>
                              <span className="text-white">{r.acceptedLabel}</span>
                              <span className="text-slate-500"> · </span>
                              <span className="text-violet-300">{r.tierLabel}</span>
                              <span className="text-amber-300"> +{r.points}</span>
                            </>
                          ) : (
                            <span className="text-slate-500">Nothing landed · +0</span>
                          )}
                        </p>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col items-center gap-3 pt-6">
                    <button
                      type="button"
                      onClick={playAgain}
                      className={`${bodyFont.className} unku-submit-pill inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-b from-amber-200 via-blue-500 to-violet-800 px-8 py-3 text-base font-bold text-white`}
                    >
                      Play Again
                    </button>
                    <Link
                      href="/unkrillion"
                      className={`${bodyFont.className} text-sm text-slate-400 hover:text-violet-300`}
                    >
                      Classic Unkrillion (7 rounds)
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          <p className={`${bodyFont.className} mt-4 text-center text-sm text-slate-400`}>
            Fan-made Unkrillion Unlimited on{' '}
            <strong className="font-semibold text-white">KrillionPro</strong>. Endless sibling of{' '}
            <Link href="/unkrillion" className="text-violet-300 hover:underline">
              Unkrillion
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
