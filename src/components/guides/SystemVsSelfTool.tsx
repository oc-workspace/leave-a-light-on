'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { summarizeQuiz } from '@/lib/quiz';
import type { QuizQuestion } from '@/types/content';

export function SystemVsSelfTool({ questions }: { questions: QuizQuestion[] }) {
  const t = useTranslations('guides.quiz');
  const common = useTranslations('common');
  const [answers, setAnswers] = useState<number[]>([]);
  const [started, setStarted] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const done = answers.length === questions.length;

  useEffect(() => {
    if (started) headingRef.current?.focus();
  }, [started, answers.length]);

  const heading = 'text-xl focus:outline-none';

  if (!started) {
    return (
      <div>
        <h3 className="text-2xl">{t('title')}</h3>
        <p className="mt-2 text-muted">{t('text')}</p>
        <button type="button" className="btn-primary mt-6" onClick={() => setStarted(true)}>{t('start')}</button>
      </div>
    );
  }

  if (!done) {
    const question = questions[answers.length];
    return (
      <div key={question.id} className="fade-in">
        <p className="text-sm text-muted">{t('progress', { current: answers.length + 1, total: questions.length })}</p>
        <h3 ref={headingRef} tabIndex={-1} className={`mt-2 ${heading}`}>{question.question}</h3>
        <div className="mt-5 grid gap-3">
          {question.options.map((option, index) => (
            <button
              key={option.label}
              type="button"
              className="min-h-12 rounded-xl border border-line bg-paper px-4 py-3 text-left transition-colors duration-300 hover:border-sage"
              onClick={() => setAnswers([...answers, index])}
            >
              {option.label}
            </button>
          ))}
        </div>
        {answers.length > 0 && (
          <button type="button" className="link mt-4 py-2 text-sm" onClick={() => setAnswers(answers.slice(0, -1))}>
            {common('previous')}
          </button>
        )}
      </div>
    );
  }

  const { environment, self, steps } = summarizeQuiz(questions, answers);
  return (
    <div className="fade-in">
      <h3 ref={headingRef} tabIndex={-1} className={heading}>{t('resultTitle')}</h3>
      <p className="mt-2 text-sm text-muted">{t('resultIntro')}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <section className="rounded-xl bg-clay-soft p-5">
          <h4 className="font-medium text-clay">{t('environment')}</h4>
          <Findings items={environment} empty={t('environmentEmpty')} />
        </section>
        <section className="rounded-xl bg-sage-soft p-5">
          <h4 className="font-medium text-sage">{t('self')}</h4>
          <Findings items={self} empty={t('selfEmpty')} />
        </section>
      </div>
      {steps.length > 0 && (
        <section className="mt-6">
          <h4 className="font-medium">{t('steps')}</h4>
          <ol className="mt-2 list-decimal space-y-3 pl-5">
            {steps.map((step) => (
              <li key={step.text}>
                {step.text}
                {step.link && <> <Link href={step.link.href} className="link">{step.link.label}</Link></>}
              </li>
            ))}
          </ol>
        </section>
      )}
      <button type="button" className="btn-quiet mt-6" onClick={() => setAnswers([])}>{common('restart')}</button>
    </div>
  );
}

function Findings({ items, empty }: { items: string[]; empty: string }) {
  if (!items.length) return <p className="mt-2 text-[15px]">{empty}</p>;
  return (
    <ul className="mt-2 space-y-3 text-[15px]">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}
