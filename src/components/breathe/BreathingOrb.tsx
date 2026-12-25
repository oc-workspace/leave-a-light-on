'use client';

import { Pause, Play } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

const MODES = {
  '4-4-4': [4, 4, 4],
  '4-7-8': [4, 7, 8],
} as const;
const PHASES = ['in', 'hold', 'out'] as const;
type Mode = keyof typeof MODES;

export function BreathingOrb() {
  const t = useTranslations('breathe');
  const [mode, setMode] = useState<Mode>('4-4-4');
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState({ phase: 0, left: 4 });

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setBeat(({ phase, left }) => {
        if (left > 1) return { phase, left: left - 1 };
        const next = (phase + 1) % 3;
        return { phase: next, left: MODES[mode][next] };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [running, mode]);

  function reset(nextMode: Mode, nextRunning: boolean) {
    setMode(nextMode);
    setBeat({ phase: 0, left: MODES[nextMode][0] });
    setRunning(nextRunning);
  }

  const expanded = running && beat.phase !== 2;
  const seconds = running ? MODES[mode][beat.phase] : 1;

  return (
    <div className="flex flex-col items-center">
      <div className="relative grid size-72 place-items-center">
        <div
          aria-hidden
          className="absolute size-64 rounded-full bg-sage-soft ease-in-out motion-reduce:!scale-90"
          style={{ transform: `scale(${expanded ? 1 : 0.55})`, transition: `transform ${seconds}s ease-in-out` }}
        />
        <div
          aria-hidden
          className="absolute size-44 rounded-full bg-sage opacity-20 motion-reduce:!scale-90"
          style={{ transform: `scale(${expanded ? 1 : 0.6})`, transition: `transform ${seconds}s ease-in-out` }}
        />
        <div className="relative text-center">
          <p className="font-serif text-xl" aria-live="polite">
            {running ? t(`phases.${PHASES[beat.phase]}`) : t('ready')}
          </p>
          {running && <p className="text-lg tabular-nums text-muted" aria-hidden>{beat.left}</p>}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
        <button type="button" className="btn-primary min-w-28" onClick={() => reset(mode, !running)}>
          {running ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
          {running ? t('pause') : t('start')}
        </button>
        <div role="group" aria-label={t('mode')} className="flex gap-2">
          {(Object.keys(MODES) as Mode[]).map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={mode === item}
              className={`chip tabular-nums ${mode === item ? 'chip-on' : ''}`}
              onClick={() => reset(item, running)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <p className="mt-4 text-center text-sm text-muted">{t('comfort')}</p>
    </div>
  );
}
