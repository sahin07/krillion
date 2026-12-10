'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Music, Timer, Volume2, VolumeX } from 'lucide-react';
import GamePageIntro from '@/components/game/GamePageIntro';
import VariantDailyAtmosphere from '@/components/variant-daily/VariantDailyAtmosphere';
import { useDiveAudio } from '@/hooks/useDiveAudio';
import { bodyFont, pixelFont } from '@/lib/fonts';
import {
  formatCountdown,
  msUntilNextUtcMidnight,
  VARIANT_DAILY_CONFIG,
  VDG_TIER_LABELS,
  variantDailyRankForScore,
  vdgMeterFromTier,
} from '@/lib/dive/variant-daily';
import {
  getVdgBoardEntries,
  getVdgDiverName,
  getVdgResult,
  getVdgStreak,
  hasVdgCompletedDate,
  onVdgProgress,
  saveVdgResult,
  setVdgDiverName,
  submitVdgBoardEntry,
  type VariantDailyBoardEntry,
  type VariantDailyResult,
} from '@/lib/dive/variant-daily-local';
import type { DivePhase, PromptResult, PublicDivePack, TierId } from '@/lib/dive/types';
import { cn } from '@/lib/utils';

type PublicPack = PublicDivePack & { category?: string };

function TimerRing({ seconds, max }: { seconds: number; max: number }) {
  const pct = Math.max(0, Math.min(1, seconds / max));
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct);
  const urgent = seconds <= 5;

  return (
    <div className="relative h-12 w-12 shrink-0" aria-hidden="true">
      <svg className="h-full w-full -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgba(148,163,184,0.25)" strokeWidth="3" />
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke={urgent ? '#fbbf24' : '#2dd4bf'}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-[stroke-dashoffset] duration-200"
        />
      </svg>
      <span
        className={`${pixelFont.className} absolute inset-0 flex items-center justify-center text-[10px] ${
          urgent ? 'text-amber-300' : 'text-teal-200'
        }`}
      >
        {String(seconds).padStart(2, '0')}
      </span>
    </div>
  );
}

function RarityMeter({ tier }: { tier: TierId | null }) {
  const fill = vdgMeterFromTier(tier);
  const pct = Math.round(fill * 100);
  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-teal-400/30 bg-black/55 px-3 py-3 backdrop-blur-sm">
      <div className="relative h-36 w-3">
        <div className="relative h-full w-full overflow-hidden rounded-sm bg-black/80">
          <div
            className="absolute bottom-0 left-0 right-0 transition-[height] duration-500"
            style={{
              height: `${pct}%`,
              background: 'linear-gradient(to top, #0d9488, #2dd4bf, #fbbf24, #fef3c7)',
            }}
          />
        </div>
      </div>
      <p className={`${pixelFont.className} max-w-[5.5rem] text-center text-[7px] leading-tight text-teal-100`}>
        {tier ? VDG_TIER_LABELS[tier] : 'Rarity'}
      </p>
    </div>
  );
}

export default function VariantDailyGame() {
  const [publicPack, setPublicPack] = useState<PublicPack | null>(null);
  const [dailyDate, setDailyDate] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [practice, setPractice] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [phase, setPhase] = useState<DivePhase>('lobby');
  const [answer, setAnswer] = useState('');
  const [secondsLeft, setSecondsLeft] = useState<number>(VARIANT_DAILY_CONFIG.promptSeconds);
  const [lastResult, setLastResult] = useState<PromptResult | null>(null);
  const [meterTier, setMeterTier] = useState<TierId | null>(null);
  const [processing, setProcessing] = useState(false);
  const [shareNote, setShareNote] = useState<string | null>(null);
  const [countdown, setCountdown] = useState('--:--:--');
  const [streak, setStreak] = useState({ count: 0, best: 0, lastDate: null as string | null });
  const [completed, setCompleted] = useState(false);
  const [savedResult, setSavedResult] = useState<VariantDailyResult | null>(null);
  const [board, setBoard] = useState<VariantDailyBoardEntry[]>([]);
  const [diverName, setDiverName] = useState('Player');

  const inputRef = useRef<HTMLInputElement>(null);
  const lockedRef = useRef(false);
  const recordedRef = useRef(false);
  const audio = useDiveAudio();

  const promptSeconds = publicPack?.promptSeconds ?? VARIANT_DAILY_CONFIG.promptSeconds;
  const currentPrompt = publicPack?.prompts[0];
  const playing = phase === 'prompt' || phase === 'result' || phase === 'summary';
  const finalRank = variantDailyRankForScore(lastResult?.points ?? savedResult?.score ?? 0);

  const refreshLocal = useCallback((date: string | null) => {
    setStreak(getVdgStreak());
    setDiverName(getVdgDiverName());
    if (!date) return;
    setCompleted(hasVdgCompletedDate(date));
    setSavedResult(getVdgResult(date));
    setBoard(getVdgBoardEntries(date));
  }, []);

  const loadDaily = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    recordedRef.current = false;
    try {
      const res = await fetch('/api/dive/variant-daily');
      if (!res.ok) throw new Error('load failed');
      const data = (await res.json()) as {
        date: string;
        practice?: boolean;
        category?: string;
        pack: PublicPack;
      };
      setDailyDate(data.date);
      setPractice(Boolean(data.practice));
      setCategory(data.category ?? data.pack.category ?? null);
      setPublicPack(data.pack);
      setPhase('lobby');
      setAnswer('');
      setLastResult(null);
      setMeterTier(null);
      lockedRef.current = false;
      refreshLocal(data.date);
    } catch {
      setLoadError('Could not load Variant Daily Game. Try again.');
    } finally {
      setLoading(false);
    }
  }, [refreshLocal]);

  useEffect(() => {
    void loadDaily();
  }, [loadDaily]);

  useEffect(() => {
    return onVdgProgress(() => refreshLocal(dailyDate));
  }, [dailyDate, refreshLocal]);

  useEffect(() => {
    const tick = () => setCountdown(formatCountdown(msUntilNextUtcMidnight()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const beginChallenge = async () => {
    if (!publicPack || !dailyDate) return;
    if (!practice && hasVdgCompletedDate(dailyDate)) {
      setSavedResult(getVdgResult(dailyDate));
      setPhase('summary');
      return;
    }
    await audio.unlock();
    audio.sfxDive();
    void audio.startMusic();
    setAnswer('');
    setLastResult(null);
    setMeterTier(null);
    lockedRef.current = false;
    recordedRef.current = false;
    setSecondsLeft(promptSeconds);
    setPhase('prompt');
  };

  const resolvePrompt = useCallback(
    async (submitted: string | null, timedOut: boolean, passed = false) => {
      if (lockedRef.current || !publicPack || !currentPrompt) return;
      lockedRef.current = true;
      setProcessing(true);
      audio.sfxClick();

      let result: PromptResult;

      if (passed) {
        result = {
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
          result = data.result;
          if (result.tier) {
            result = { ...result, tierLabel: VDG_TIER_LABELS[result.tier] };
          }
        } catch {
          result = {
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

      if (result.points > 0) audio.sfxHit();
      else audio.sfxMiss();

      window.setTimeout(() => {
        setMeterTier(result.tier);
        setLastResult(result);
        setProcessing(false);
        setPhase('result');
      }, 320);
    },
    [publicPack, currentPrompt, audio]
  );

  // Persist after reveal → summary transition for official day
  useEffect(() => {
    if (phase !== 'result' || !lastResult || !dailyDate || !publicPack) return;
    if (practice || recordedRef.current) return;
    recordedRef.current = true;

    const rank = variantDailyRankForScore(lastResult.points);
    const stored: VariantDailyResult = {
      date: dailyDate,
      packId: publicPack.id,
      score: lastResult.points,
      points: lastResult.points,
      tier: lastResult.tier,
      tierLabel: lastResult.tierLabel,
      acceptedLabel: lastResult.acceptedLabel,
      submitted: lastResult.submitted,
      timedOut: lastResult.timedOut,
      passed: !lastResult.submitted && !lastResult.timedOut && lastResult.points === 0,
      rankTitle: rank.title,
      at: new Date().toISOString(),
    };
    saveVdgResult(stored);
    submitVdgBoardEntry({
      date: dailyDate,
      score: lastResult.points,
      points: lastResult.points,
      tierLabel: lastResult.tierLabel,
      acceptedLabel: lastResult.acceptedLabel,
      submitted: lastResult.submitted,
    });
    refreshLocal(dailyDate);
  }, [phase, lastResult, dailyDate, publicPack, practice, refreshLocal]);

  const onSubmit = () => {
    if (!answer.trim() || processing || phase !== 'prompt') return;
    void resolvePrompt(answer, false);
  };

  const onPass = () => {
    if (processing || phase !== 'prompt') return;
    void resolvePrompt(null, false, true);
  };

  const onContinueToSummary = () => {
    audio.sfxClick();
    setPhase('summary');
  };

  const shareResults = async () => {
    const score = lastResult?.points ?? savedResult?.score ?? 0;
    const tier = lastResult?.tierLabel ?? savedResult?.tierLabel ?? 'Miss';
    const rank = variantDailyRankForScore(score).title;
    const text = `Variant Daily Game ${dailyDate ?? ''}\n${score} pts · ${tier}\nRank: ${rank}\nkrillion.pro/variant-daily-game`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Variant Daily Game', text, url: window.location.href });
      } else {
        await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
        setShareNote('Copied to clipboard');
        window.setTimeout(() => setShareNote(null), 2000);
      }
    } catch {
      /* cancelled */
    }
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
  }, [phase]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const alreadyPlayed = Boolean(dailyDate && completed && !practice);
  const displayResult = lastResult
    ? {
        score: lastResult.points,
        tierLabel: lastResult.tierLabel,
        acceptedLabel: lastResult.acceptedLabel,
        submitted: lastResult.submitted,
        timedOut: lastResult.timedOut,
      }
    : savedResult
      ? {
          score: savedResult.score,
          tierLabel: savedResult.tierLabel,
          acceptedLabel: savedResult.acceptedLabel,
          submitted: savedResult.submitted,
          timedOut: savedResult.timedOut,
        }
      : null;

  if (loading) {
    return (
      <div className="relative flex min-h-[40vh] items-center justify-center bg-[#061018] py-20 text-teal-100">
        <VariantDailyAtmosphere variant="page" />
        <p className={`${bodyFont.className} relative z-10 text-sm`}>Loading today’s challenge…</p>
      </div>
    );
  }

  if (loadError || !publicPack) {
    return (
      <div className="relative flex min-h-[40vh] flex-col items-center justify-center gap-4 bg-[#061018] px-4 py-20">
        <VariantDailyAtmosphere variant="page" />
        <p className={`${bodyFont.className} relative z-10 text-slate-300`}>
          {loadError ?? 'Unavailable.'}
        </p>
        <button
          type="button"
          onClick={() => void loadDaily()}
          className={`${bodyFont.className} relative z-10 rounded-xl border border-teal-400/50 px-4 py-2 text-teal-100`}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div id="vdg-play" className="relative isolate scroll-mt-20 bg-[#061018] text-white">
      <VariantDailyAtmosphere variant="page" />

      <div className="relative z-10">
        <GamePageIntro
          tone="science"
          activeId="variant-daily"
          title="Play Variant Daily Game – A New Rare Answer Challenge Every Day"
          description="One New Challenge. Countless Possible Answers. A fresh question every day — think differently, submit an unexpected answer, and discover how rare your choice really is."
        />

        <div className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
          {/* Hero strip */}
          <div className="mb-6 rounded-2xl border border-teal-400/25 bg-black/35 px-5 py-5 backdrop-blur-sm sm:px-7">
            <p className={`${pixelFont.className} text-[8px] tracking-[0.18em] text-teal-300`}>
              VARIANT DAILY GAME
            </p>
            <h2 className={`${pixelFont.className} mt-2 text-[clamp(1rem,3.2vw,1.55rem)] leading-tight text-white`}>
              One New Challenge. Countless Possible Answers.
            </h2>
            <p className={`${bodyFont.className} mt-3 max-w-2xl text-sm leading-relaxed text-slate-300`}>
              A new question awaits every day. Think differently, submit an unexpected answer, and
              discover how rare your choice really is.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href="#vdg-arena"
                className={`${bodyFont.className} vdg-submit-pill inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-700 px-6 py-2.5 text-sm font-bold text-white`}
              >
                Play Today&apos;s Challenge
              </a>
              <p className={`${pixelFont.className} text-[9px] tracking-wide text-amber-200`}>
                Next challenge in {countdown} UTC
              </p>
            </div>
          </div>

          <div
            id="vdg-arena"
            className="relative overflow-hidden rounded-2xl border-2 border-teal-400/45 bg-[#071820]/85 shadow-[0_0_48px_rgba(45,212,191,0.18)]"
          >
            <VariantDailyAtmosphere variant="viewport" />

            {playing && (
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 px-3 pt-3 sm:px-5 sm:pt-4">
                <div className="rounded-lg border border-teal-400/35 bg-black/60 px-3 py-2 backdrop-blur-sm">
                  <p className={`${pixelFont.className} text-[9px] tracking-wide text-teal-100`}>
                    {category ?? 'Daily'} · One attempt
                  </p>
                </div>
                <div className="rounded-lg border border-teal-400/35 bg-black/60 px-3 py-2 backdrop-blur-sm">
                  <p
                    className={cn(
                      `${pixelFont.className} flex items-center gap-1.5 text-[9px] tabular-nums text-white`,
                      secondsLeft <= 5 && phase === 'prompt' && 'text-amber-300'
                    )}
                  >
                    <Timer className="h-3.5 w-3.5 opacity-90" aria-hidden="true" />
                    {mm}:{ss}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={audio.soundOn ? 'Mute sound' : 'Unmute sound'}
                    onClick={() => {
                      audio.setSoundOn(!audio.soundOn);
                      audio.sfxClick();
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-teal-400/40 bg-black/55 text-white"
                  >
                    {audio.soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 text-slate-400" />}
                  </button>
                  <button
                    type="button"
                    aria-label={audio.musicOn ? 'Mute music' : 'Unmute music'}
                    onClick={() => audio.setMusicEnabled(!audio.musicOn)}
                    className={cn(
                      'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-teal-400/40 bg-black/55',
                      audio.musicOn ? 'text-teal-200' : 'text-slate-400'
                    )}
                  >
                    <Music className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            <div className="relative z-10 flex min-h-[28rem] flex-col px-4 pb-4 sm:min-h-[32rem] sm:px-6">
              {phase === 'lobby' && (
                <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-12 text-center">
                  <div className="vdg-card w-full max-w-xl rounded-2xl px-6 py-10 sm:px-10">
                    <p className={`${pixelFont.className} text-[8px] tracking-[0.18em] text-teal-300`}>
                      {dailyDate} UTC · {category ?? 'Challenge'}
                    </p>
                    <h3
                      className={`${pixelFont.className} mt-3 text-[clamp(1.05rem,3.6vw,1.7rem)] leading-tight text-white`}
                    >
                      TODAY&apos;S VARIANT
                    </h3>
                    <p className={`${bodyFont.className} mt-4 text-sm leading-relaxed text-slate-300 sm:text-base`}>
                      One question. One official answer. {VARIANT_DAILY_CONFIG.promptSeconds} seconds.
                      Rarity points for uncommon valid picks. Streak counts when you return tomorrow.
                    </p>
                    <dl className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-2">
                      {[
                        { label: 'Streak', value: String(streak.count) },
                        { label: 'Best', value: String(streak.best) },
                        { label: 'Reset', value: countdown.slice(0, 5) },
                      ].map((stat) => (
                        <div key={stat.label} className="rounded-xl border border-white/10 bg-black/45 px-2 py-3">
                          <dt className={`${bodyFont.className} text-[10px] font-semibold uppercase tracking-wide text-slate-400`}>
                            {stat.label}
                          </dt>
                          <dd className={`${pixelFont.className} mt-1 text-sm text-teal-200`}>{stat.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <label className={`${bodyFont.className} mt-5 block text-left text-xs text-slate-400`}>
                      Display name
                      <input
                        type="text"
                        value={diverName}
                        maxLength={16}
                        onChange={(e) => {
                          setDiverName(e.target.value);
                          setVdgDiverName(e.target.value);
                        }}
                        className="mt-1 w-full rounded-lg border border-teal-400/30 bg-black/50 px-3 py-2 text-sm text-white outline-none focus:border-teal-300"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => void beginChallenge()}
                      className={`${bodyFont.className} vdg-submit-pill mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 via-cyan-600 to-teal-800 px-10 py-3.5 text-base font-bold text-white`}
                    >
                      {alreadyPlayed ? 'View today’s result' : "Play Today's Challenge"}
                    </button>
                    {alreadyPlayed && (
                      <p className={`${bodyFont.className} mt-3 text-xs text-amber-200/90`}>
                        Official attempt used. Next challenge in {countdown}.
                      </p>
                    )}
                    <p className={`${bodyFont.className} mt-4 text-xs text-slate-500`}>
                      Practice archive:{' '}
                      <Link href="/daily-challenge" className="text-teal-300 hover:underline">
                        Daily Dive
                      </Link>{' '}
                      · multi-round cousin
                    </p>
                  </div>
                </div>
              )}

              {phase === 'prompt' && currentPrompt && (
                <div className="relative z-10 flex flex-1 flex-col gap-4 py-6 sm:flex-row sm:items-start">
                  <div className="hidden sm:block">
                    <RarityMeter tier={meterTier} />
                  </div>
                  <div className="vdg-card flex flex-1 flex-col rounded-2xl px-5 py-6 sm:px-8">
                    <div className="flex items-start justify-between gap-3">
                      <p className={`${pixelFont.className} text-[8px] tracking-[0.16em] text-teal-300`}>
                        {category ?? 'Challenge'}
                      </p>
                      <TimerRing seconds={secondsLeft} max={promptSeconds} />
                    </div>
                    <h3 className={`${bodyFont.className} mt-4 text-xl font-semibold leading-snug text-white sm:text-2xl`}>
                      {currentPrompt.prompt}
                    </h3>
                    <input
                      ref={inputRef}
                      type="text"
                      value={answer}
                      disabled={processing}
                      onChange={(e) => setAnswer(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') onSubmit();
                      }}
                      placeholder="Type a valid unusual answer…"
                      className={`${bodyFont.className} vdg-answer-field mt-6 w-full rounded-xl border border-teal-400/40 bg-black/55 px-4 py-3.5 text-base text-white outline-none placeholder:text-slate-500 focus:border-teal-300`}
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                    />
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={processing || !answer.trim()}
                        onClick={onSubmit}
                        className={`${bodyFont.className} vdg-submit-pill inline-flex min-h-11 flex-1 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-700 px-6 text-sm font-bold text-white disabled:opacity-40 sm:flex-none`}
                      >
                        Submit
                      </button>
                      <button
                        type="button"
                        disabled={processing}
                        onClick={onPass}
                        className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-black/40 px-5 text-sm font-semibold text-slate-200 hover:border-amber-300/50`}
                      >
                        Pass
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {phase === 'result' && lastResult && (
                <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-10 text-center">
                  <div className="vdg-card w-full max-w-lg rounded-2xl px-6 py-9 sm:px-10">
                    <p className={`${pixelFont.className} text-[8px] tracking-[0.18em] text-teal-300`}>
                      {lastResult.points > 0 ? 'HIT' : lastResult.timedOut ? 'TIME' : 'MISS'}
                    </p>
                    <h3 className={`${pixelFont.className} mt-3 text-2xl text-white`}>
                      {lastResult.points > 0 ? `+${lastResult.points}` : '+0'}
                    </h3>
                    <p className={`${bodyFont.className} mt-3 text-base text-slate-200`}>
                      {lastResult.tierLabel ??
                        (lastResult.timedOut
                          ? 'Time ran out'
                          : lastResult.submitted
                            ? 'Nothing landed — answer not in today’s valid bank'
                            : 'Passed')}
                    </p>
                    {lastResult.acceptedLabel && (
                      <p className={`${bodyFont.className} mt-2 text-sm text-teal-200`}>
                        Accepted as <span className="font-semibold">{lastResult.acceptedLabel}</span>
                      </p>
                    )}
                    {lastResult.submitted && !lastResult.acceptedLabel && (
                      <p className={`${bodyFont.className} mt-2 text-sm text-slate-400`}>
                        You wrote: {lastResult.submitted}
                      </p>
                    )}
                    <p className={`${bodyFont.className} mt-4 text-sm text-amber-100/90`}>
                      Rank preview: {variantDailyRankForScore(lastResult.points).title}
                    </p>
                    <button
                      type="button"
                      onClick={onContinueToSummary}
                      className={`${bodyFont.className} vdg-submit-pill mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-700 px-8 text-sm font-bold text-white`}
                    >
                      See results
                    </button>
                  </div>
                </div>
              )}

              {phase === 'summary' && (
                <div className="relative z-10 flex flex-1 flex-col items-center justify-center py-10 text-center">
                  <div className="vdg-card w-full max-w-lg rounded-2xl px-6 py-9 sm:px-10">
                    <p className={`${pixelFont.className} text-[8px] tracking-[0.18em] text-teal-300`}>
                      DIVE COMPLETE · {dailyDate}
                    </p>
                    <h3 className={`${pixelFont.className} mt-3 text-[clamp(1.1rem,3.5vw,1.65rem)] text-white`}>
                      {finalRank.title}
                    </h3>
                    <p className={`${bodyFont.className} mt-2 text-sm text-slate-300`}>{finalRank.blurb}</p>
                    <p className={`${pixelFont.className} mt-5 text-3xl text-amber-200`}>
                      {displayResult?.score ?? 0}
                      <span className="ml-2 text-sm text-slate-400">pts</span>
                    </p>
                    {displayResult?.tierLabel && (
                      <p className={`${bodyFont.className} mt-2 text-sm text-teal-200`}>
                        {displayResult.tierLabel}
                        {displayResult.acceptedLabel ? ` · ${displayResult.acceptedLabel}` : ''}
                      </p>
                    )}
                    <p className={`${bodyFont.className} mt-4 text-xs text-slate-400`}>
                      Streak {streak.count} · Best {streak.best} · Next in {countdown}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => void shareResults()}
                        className={`${bodyFont.className} inline-flex min-h-11 items-center justify-center rounded-full border border-teal-300/50 bg-black/40 px-5 text-sm font-semibold text-teal-100`}
                      >
                        Share result
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          audio.sfxClick();
                          setPhase('lobby');
                        }}
                        className={`${bodyFont.className} vdg-submit-pill inline-flex min-h-11 items-center justify-center rounded-full bg-gradient-to-r from-teal-500 to-cyan-700 px-5 text-sm font-bold text-white`}
                      >
                        Back to lobby
                      </button>
                    </div>
                    {shareNote && (
                      <p className={`${bodyFont.className} mt-2 text-xs text-emerald-300`}>{shareNote}</p>
                    )}
                    {board.length > 0 && (
                      <div className="mt-8 text-left">
                        <p className={`${pixelFont.className} text-[8px] tracking-wide text-teal-300`}>
                          DEVICE LEADERBOARD
                        </p>
                        <ul className="mt-3 space-y-1.5">
                          {board.slice(0, 8).map((e, i) => (
                            <li
                              key={e.id}
                              className={`${bodyFont.className} flex justify-between rounded-lg border border-white/10 bg-black/35 px-3 py-2 text-sm`}
                            >
                              <span className="text-slate-200">
                                {i + 1}. {e.name}
                              </span>
                              <span className="tabular-nums text-amber-200">{e.score}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
