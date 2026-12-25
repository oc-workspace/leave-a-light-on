'use client';

import { useTranslations } from 'next-intl';
import { useRef, useState, type KeyboardEvent } from 'react';
import type { ReplyLibrary } from '@/types/content';
import { AnonymousLetterForm } from './AnonymousLetterForm';
import { BurnAfterWriting } from './BurnAfterWriting';

const TABS = ['burn', 'letter'] as const;

export function VentRoom({ library, hasStories }: { library: ReplyLibrary; hasStories: boolean }) {
  const t = useTranslations('vent');
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = 1 - active;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={t('tabs')} className="flex gap-2" onKeyDown={onKeyDown}>
        {TABS.map((tab, index) => (
          <button
            key={tab}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`tab-${tab}`}
            aria-controls={`panel-${tab}`}
            aria-selected={active === index}
            tabIndex={active === index ? 0 : -1}
            className={`chip min-h-11 text-base ${active === index ? 'chip-on' : ''}`}
            onClick={() => setActive(index)}
          >
            {t(tab === 'burn' ? 'tabBurn' : 'tabLetter')}
          </button>
        ))}
      </div>
      {/* 两个面板都保持挂载，切换时不会丢掉正在写的内容。 */}
      <div role="tabpanel" id="panel-burn" aria-labelledby="tab-burn" hidden={active !== 0} className="mt-6">
        <BurnAfterWriting hasStories={hasStories} />
      </div>
      <div role="tabpanel" id="panel-letter" aria-labelledby="tab-letter" hidden={active !== 1} className="mt-6">
        <AnonymousLetterForm library={library} />
      </div>
    </div>
  );
}
