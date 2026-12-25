'use client';

import { Download } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState, type FormEvent } from 'react';
import { renderMemoImage } from '@/lib/memo-image';
import { detectCrisis } from '@/lib/safety';
import { CopyButton } from '../ui/CopyButton';
import { PrivateTextarea } from '../ui/PrivateTextarea';
import { SafetyBanner } from '../vent/SafetyBanner';

const STEPS = ['worry', 'month', 'cards', 'years'] as const;
type Answers = Record<(typeof STEPS)[number], string>;
const EMPTY: Answers = { worry: '', month: '', cards: '', years: '' };

export function FiveYearPerspectiveTool() {
  const t = useTranslations('guides.fiveYear');
  const common = useTranslations('common');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(EMPTY);
  const [concern, setConcern] = useState(false);
  const done = step === STEPS.length;

  function next(event: FormEvent) {
    event.preventDefault();
    setStep(step + 1);
  }

  if (done) {
    const memo = {
      title: t('cardTitle'),
      sections: STEPS.map((key) => ({ label: t(`cardLabels.${key}`), text: answers[key].trim() })),
      foot: t('cardFoot'),
    };
    const plain = [memo.title, ...memo.sections.map((s) => `${s.label}\n${s.text}`), memo.foot].join('\n\n');
    return (
      <div>
        {concern && <SafetyBanner />}
        <article className="fade-in rounded-2xl border border-line bg-paper p-6 sm:p-8" role="status">
          <h3 className="text-2xl">{memo.title}</h3>
          <dl className="mt-5 space-y-5">
            {memo.sections.map((section) => (
              <div key={section.label}>
                <dt className="text-sm text-sage">{section.label}</dt>
                <dd className="whitespace-pre-wrap break-words">{section.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 font-serif text-muted">{memo.foot}</p>
        </article>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn-primary"
            onClick={async () => {
              const url = URL.createObjectURL(await renderMemoImage(memo));
              const link = document.createElement('a');
              link.href = url;
              link.download = `${memo.title}.png`;
              link.click();
              setTimeout(() => URL.revokeObjectURL(url), 1000);
            }}
          >
            <Download size={16} aria-hidden />
            {t('saveImage')}
          </button>
          <CopyButton text={plain} label={t('copyText')} />
          <button type="button" className="btn-quiet" onClick={() => { setAnswers(EMPTY); setStep(0); }}>
            {common('restart')}
          </button>
        </div>
        <p className="mt-3 text-sm text-muted">{common('privacyLocal')}</p>
      </div>
    );
  }

  const key = STEPS[step];
  return (
    <form onSubmit={next}>
      <h3 className="text-2xl">{t('title')}</h3>
      <p className="mt-2 text-muted">{t('text')}</p>
      {concern && <div className="mt-5"><SafetyBanner /></div>}
      <div key={key} className="fade-in mt-6">
        <label htmlFor={`five-${key}`} className="block font-medium">
          <span className="mr-2 text-sm font-normal text-muted">{step + 1}/{STEPS.length}</span>
          {t(`steps.${key}.question`)}
        </label>
        <p id={`five-${key}-hint`} className="text-sm text-muted">{t(`steps.${key}.hint`)}</p>
        <PrivateTextarea
          id={`five-${key}`}
          aria-describedby={`five-${key}-hint five-note`}
          className="mt-3 min-h-32 resize-y"
          value={answers[key]}
          autoFocus={step > 0}
          onChange={(event) => {
            setAnswers({ ...answers, [key]: event.target.value });
            if (detectCrisis(event.target.value)) setConcern(true);
          }}
        />
      </div>
      <p id="five-note" className="mt-2 text-sm text-muted">
        {answers[key].trim() ? common('privacyLocal') : t('empty')}
      </p>
      <div className="mt-4 flex gap-3">
        {step > 0 && (
          <button type="button" className="btn-quiet" onClick={() => setStep(step - 1)}>{common('previous')}</button>
        )}
        <button type="submit" className="btn-primary" disabled={!answers[key].trim()}>
          {step === STEPS.length - 1 ? t('finish') : common('next')}
        </button>
      </div>
    </form>
  );
}
