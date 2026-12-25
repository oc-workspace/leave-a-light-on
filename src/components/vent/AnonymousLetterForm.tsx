'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from '@/i18n/navigation';
import { composeReply, type ComposedReply } from '@/lib/reply';
import { detectCrisis } from '@/lib/safety';
import {
  SITUATIONS,
  SUPPORT_PREFERENCES,
  type ReplyLibrary,
  type Situation,
  type SupportPreference,
} from '@/types/content';
import { PrivateTextarea } from '../ui/PrivateTextarea';
import { SafetyBanner } from './SafetyBanner';

export function AnonymousLetterForm({ library }: { library: ReplyLibrary }) {
  const t = useTranslations('vent.letter');
  const [situations, setSituations] = useState<Situation[]>([]);
  const [text, setText] = useState('');
  const [preference, setPreference] = useState<SupportPreference>('listen-only');
  const [reply, setReply] = useState<ComposedReply | null>(null);
  const [concern, setConcern] = useState(false);
  const replyRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (reply) replyRef.current?.focus();
  }, [reply]);

  function submit(event: FormEvent) {
    event.preventDefault();
    setReply(composeReply(library, situations, preference));
  }

  function again() {
    setReply(null);
    setText('');
    setSituations([]);
  }

  if (reply) {
    return (
      <div>
        {concern && <SafetyBanner />}
        <article className="fade-in rounded-2xl border border-line bg-card p-6 sm:p-10">
          <h2 ref={replyRef} tabIndex={-1} className="text-2xl focus:outline-none">{t('replyTitle')}</h2>
          <div className="mt-6 space-y-5 font-serif text-[17px] leading-loose">
            <p>{t('salutation')}</p>
            {reply.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {reply.link && (
            <Link href={reply.link.href} className="link mt-6 inline-block py-2">{reply.link.label}</Link>
          )}
          <p className="mt-6 text-right text-sm text-muted">{t('signature')}</p>
        </article>
        <p className="mt-5 text-sm text-muted">{t('future')}</p>
        <button type="button" className="btn-quiet mt-4" onClick={again}>{t('again')}</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-8">
      <p className="text-[15px] text-sage">{t('privacy')}</p>
      <fieldset>
        <legend className="mb-3">{t('situation')}</legend>
        <div className="flex flex-wrap gap-2">
          {SITUATIONS.map((item) => {
            const on = situations.includes(item);
            return (
              <button
                key={item}
                type="button"
                aria-pressed={on}
                className={`chip ${on ? 'chip-on' : ''}`}
                onClick={() => setSituations(on ? situations.filter((value) => value !== item) : [...situations, item])}
              >
                {t(`situations.${item}`)}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div>
        <label htmlFor="letter-text" className="mb-3 block">{t('body')}</label>
        {concern && <SafetyBanner />}
        <PrivateTextarea
          id="letter-text"
          className="min-h-52 resize-y"
          placeholder={t('placeholder')}
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            if (detectCrisis(event.target.value)) setConcern(true);
          }}
        />
      </div>
      <fieldset>
        <legend className="mb-2">{t('preference')}</legend>
        {SUPPORT_PREFERENCES.map((item) => (
          <label key={item} className="flex min-h-11 items-center gap-3">
            <input
              type="radio"
              name="preference"
              className="size-4 accent-sage"
              checked={preference === item}
              onChange={() => setPreference(item)}
            />
            {t(`preferences.${item}`)}
          </label>
        ))}
      </fieldset>
      <button type="submit" className="btn-primary">{t('submit')}</button>
    </form>
  );
}
