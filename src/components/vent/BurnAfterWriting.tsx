'use client';

import { Scissors, Ship } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { Link } from '@/i18n/navigation';
import { detectCrisis } from '@/lib/safety';
import { PrivateTextarea } from '../ui/PrivateTextarea';
import { SafetyBanner } from './SafetyBanner';

type Way = 'boat' | 'shred';

export function BurnAfterWriting({ hasStories }: { hasStories: boolean }) {
  const t = useTranslations('vent.burn');
  const comforts = t.raw('comfort') as string[];
  const [text, setText] = useState('');
  const [leaving, setLeaving] = useState<Way | null>(null);
  const [gone, setGone] = useState<Way | null>(null);
  const [comfort, setComfort] = useState(0);
  // 一旦出现过高危表达，清空文字之后卡片也继续留着。
  const [concern, setConcern] = useState(false);

  useEffect(() => {
    if (!leaving) return;
    const timer = setTimeout(() => {
      setText('');
      setGone(leaving);
      setLeaving(null);
      setComfort((value) => (value + 1) % comforts.length);
    }, 1800);
    return () => clearTimeout(timer);
  }, [leaving, comforts.length]);

  function change(value: string) {
    setText(value);
    if (detectCrisis(value)) setConcern(true);
  }

  return (
    <div>
      {concern && <SafetyBanner />}
      {gone ? (
        <div className="fade-in rounded-2xl bg-paper-deep px-6 py-12 text-center" role="status">
          <p className="text-muted">{t(gone === 'boat' ? 'goneBoat' : 'goneShred')}</p>
          <p className="mt-3 font-serif text-2xl leading-relaxed">{comforts[comfort]}</p>
          <p className="mx-auto mt-6 max-w-[480px] text-[15px] text-muted">{t(hasStories ? 'afterWithStories' : 'after')}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/breathe" className="btn-primary">{t('toBreathe')}</Link>
            {hasStories && <Link href="/stories" className="btn-quiet">{t('toStories')}</Link>}
            <button type="button" className="btn-quiet" onClick={() => setGone(null)}>{t('again')}</button>
          </div>
        </div>
      ) : (
        <div>
          <p id="burn-privacy" className="mb-4 text-[15px] text-sage">{t('privacy')}</p>
          <label htmlFor="burn-text" className="mb-2 block text-sm text-muted">{t('label')}</label>
          <div className={leaving ? `leave-${leaving}` : ''}>
            <PrivateTextarea
              id="burn-text"
              aria-describedby="burn-privacy"
              className="min-h-72 resize-y"
              placeholder={t('placeholder')}
              value={text}
              readOnly={leaving !== null}
              onChange={(event) => change(event.target.value)}
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn-primary" disabled={!text.trim() || leaving !== null} onClick={() => setLeaving('boat')}>
              <Ship size={16} aria-hidden />
              {t('boat')}
            </button>
            <button type="button" className="btn-quiet" disabled={!text.trim() || leaving !== null} onClick={() => setLeaving('shred')}>
              <Scissors size={16} aria-hidden />
              {t('shred')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
