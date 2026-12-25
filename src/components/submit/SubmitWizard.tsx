'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { findIdentityHints } from '@/lib/anonymize';
import { detectCrisis } from '@/lib/safety';
import { submissionService } from '@/lib/submission';
import type { StoryDraft } from '@/types/content';
import { TimelineView } from '../stories/TimelineView';
import { CopyButton } from '../ui/CopyButton';
import { PrivateTextarea } from '../ui/PrivateTextarea';
import { SafetyBanner } from '../vent/SafetyBanner';

const STEP_FIELDS = [
  ['authorAlias', 'contextBadge', 'whatHappened', 'biggestFear'],
  ['howSurvived', 'timeElapsed', 'currentLife', 'messageToPastSelf'],
  ['incomeChange', 'recoveryDuration', 'lost', 'reclaimed'],
] as const;
const FIELDS = STEP_FIELDS.flat();
type Field = (typeof STEP_FIELDS)[number][number];
const LONG: Field[] = ['whatHappened', 'biggestFear', 'howSurvived', 'currentLife', 'messageToPastSelf'];
const OPTIONAL: Field[] = ['messageToPastSelf'];
const CHECKS = ['company', 'people', 'consent'] as const;
const LAST = STEP_FIELDS.length;

export function SubmitWizard() {
  const t = useTranslations('submit');
  const story = useTranslations('stories');
  const common = useTranslations('common');
  const steps = t.raw('steps') as string[];

  const [values, setValues] = useState(() => Object.fromEntries(FIELDS.map((f) => [f, ''])) as Record<Field, string>);
  const [checks, setChecks] = useState<string[]>([]);
  const [acceptFollowUp, setAcceptFollowUp] = useState(false);
  const [step, setStep] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [finished, setFinished] = useState(false);
  const [concern, setConcern] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) headingRef.current?.focus();
  }, [step, finished]);

  function go(next: number) {
    moved.current = true;
    setShowErrors(false);
    setStep(next);
  }

  const isMissing = (field: Field) => !OPTIONAL.includes(field) && !values[field].trim();
  const hints = findIdentityHints(FIELDS.map((field) => values[field]).join('\n'));

  const draft: StoryDraft = {
    authorAlias: values.authorAlias.trim(),
    contextBadge: values.contextBadge.trim(),
    whatHappened: values.whatHappened.trim(),
    biggestFear: values.biggestFear.trim(),
    howSurvived: values.howSurvived.trim(),
    timeElapsed: values.timeElapsed.trim(),
    currentLife: values.currentLife.trim(),
    messageToPastSelf: values.messageToPastSelf.trim(),
    tradeoff: {
      incomeChange: values.incomeChange.trim(),
      recoveryDuration: values.recoveryDuration.trim(),
      lost: values.lost.trim(),
      reclaimed: values.reclaimed.trim(),
    },
    acceptFollowUp,
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < LAST) {
      const missing = STEP_FIELDS[step].find(isMissing);
      if (missing) {
        setShowErrors(true);
        document.getElementById(`submit-${missing}`)?.focus();
        return;
      }
      go(step + 1);
      return;
    }
    if (checks.length < CHECKS.length) {
      setShowErrors(true);
      return;
    }
    await submissionService.submit(draft);
    moved.current = true;
    setFinished(true);
  }

  if (finished) {
    const plain = FIELDS.filter((field) => values[field].trim())
      .map((field) => `${t(`fields.${field}.label`)}\n${values[field].trim()}`)
      .join('\n\n');
    return (
      <div className="fade-in">
        {concern && <SafetyBanner />}
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl focus:outline-none">{t('previewTitle')}</h2>
        <p className="mt-2 text-muted">{t('previewNote')}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <CopyButton text={plain} label={t('copyAll')} className="btn-primary" />
          <button type="button" className="btn-quiet" onClick={() => { setFinished(false); go(0); }}>{t('edit')}</button>
        </div>
        <article className="mt-8 rounded-2xl border border-line bg-card p-6 sm:p-10">
          <p className="mb-8 break-words text-muted">
            <span className="text-ink">{draft.authorAlias}</span> {draft.contextBadge}
          </p>
          <TimelineView
            story={{
              darkMoment: { summary: '', whatHappened: draft.whatHappened, biggestFear: draft.biggestFear },
              howSurvived: draft.howSurvived,
              afterward: {
                timeElapsed: draft.timeElapsed,
                summary: '',
                currentLife: draft.currentLife,
                messageToPastSelf: draft.messageToPastSelf,
              },
              tradeoff: draft.tradeoff,
            }}
          />
        </article>
      </div>
    );
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_1fr]">
      <form onSubmit={submit} noValidate>
        <p className="text-sm text-muted">{t('stepOf', { current: step + 1, total: steps.length })}</p>
        <h2 ref={headingRef} tabIndex={-1} className="text-2xl focus:outline-none">{steps[step]}</h2>
        {concern && <div className="mt-5"><SafetyBanner /></div>}
        {step < LAST ? (
          <div className="mt-6 space-y-6">
            {STEP_FIELDS[step].map((field) => {
              const id = `submit-${field}`;
              const hint = t(`fields.${field}.hint`);
              const error = showErrors && isMissing(field);
              const props = {
                id,
                value: values[field],
                'aria-invalid': error || undefined,
                'aria-describedby': `${id}-note`,
                onChange: (event: { target: { value: string } }) => {
                  const value = event.target.value;
                  setValues((current) => ({ ...current, [field]: value }));
                  if (detectCrisis(value)) setConcern(true);
                },
              };
              return (
                <div key={field}>
                  <label htmlFor={id} className="block">{t(`fields.${field}.label`)}</label>
                  {LONG.includes(field) ? (
                    <PrivateTextarea {...props} className="mt-2 min-h-32 resize-y" />
                  ) : (
                    <input {...props} type="text" autoComplete="off" spellCheck={false} className="field mt-2" />
                  )}
                  <p id={`${id}-note`} className={`mt-1 text-sm ${error ? 'text-clay' : 'text-muted'}`}>
                    {error ? t('required') : hint}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-6">
            {hints.length > 0 && (
              <div className="mb-5 rounded-xl bg-clay-soft p-4" role="status">
                <p>{t('hints.title')}</p>
                <ul className="list-disc pl-5">
                  {hints.map((hint) => <li key={hint}>{t(`hints.${hint}`)}</li>)}
                </ul>
              </div>
            )}
            {CHECKS.map((check) => (
              <label key={check} className="flex min-h-11 items-start gap-3 py-2">
                <input
                  type="checkbox"
                  className="mt-2 size-4 shrink-0 accent-sage"
                  checked={checks.includes(check)}
                  onChange={(event) =>
                    setChecks(event.target.checked ? [...checks, check] : checks.filter((item) => item !== check))
                  }
                />
                {t(`checks.${check}`)}
              </label>
            ))}
            {showErrors && checks.length < CHECKS.length && (
              <p role="alert" className="text-sm text-clay">{t('checksRequired')}</p>
            )}
            <label className="mt-4 flex min-h-11 items-start gap-3 border-t border-line pt-5">
              <input
                type="checkbox"
                className="mt-2 size-4 shrink-0 accent-sage"
                checked={acceptFollowUp}
                onChange={(event) => setAcceptFollowUp(event.target.checked)}
              />
              <span>
                {t('followUp')}
                <span className="block text-sm text-muted">{t('followUpNote')}</span>
              </span>
            </label>
          </div>
        )}
        <div className="mt-8 flex gap-3">
          {step > 0 && (
            <button type="button" className="btn-quiet" onClick={() => go(step - 1)}>{common('previous')}</button>
          )}
          <button type="submit" className="btn-primary">{step === LAST ? t('finish') : common('next')}</button>
        </div>
      </form>

      <aside aria-label={t('livePreview')} className="lg:sticky lg:top-6">
        <p className="mb-2 text-sm text-muted">{t('livePreview')}</p>
        <div className="rounded-2xl border border-line bg-card p-6">
          <p className="break-words text-sm text-muted">
            <span className="text-ink">{draft.authorAlias || t('placeholderAlias')}</span> {draft.contextBadge}
          </p>
          <dl className="mt-4 space-y-4 text-[15px]">
            <div>
              <dt className="text-sm text-clay">{story('darkMoment')}</dt>
              <dd className="line-clamp-4 break-words text-muted">{draft.whatHappened || t('placeholderText')}</dd>
            </div>
            <div>
              <dt className="text-sm text-sage">{draft.timeElapsed || story('afterward')}</dt>
              <dd className="line-clamp-4 break-words">{draft.currentLife || t('placeholderText')}</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}
