'use client';

import { Check } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { RESONANCES, type Resonance } from '@/types/content';

export function ResonanceBar({ slug }: { slug: string }) {
  const t = useTranslations('stories.resonance');
  const storageKey = `resonance:${slug}`;
  const [selected, setSelected] = useState<Resonance[]>([]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      if (Array.isArray(saved)) setSelected(RESONANCES.filter((item) => saved.includes(item)));
    } catch {
      // 存储不可用或内容损坏时，当作还没有选择。
    }
  }, [storageKey]);

  function toggle(item: Resonance) {
    const next = selected.includes(item) ? selected.filter((value) => value !== item) : [...selected, item];
    setSelected(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // 仅本次生效。
    }
  }

  return (
    <section className="mt-16 border-t border-line pt-8 text-center">
      <h2 className="text-lg">{t('title')}</h2>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {RESONANCES.map((item) => {
          const on = selected.includes(item);
          return (
            <button
              key={item}
              type="button"
              aria-pressed={on}
              className={`chip gap-2 ${on ? 'chip-on' : ''}`}
              onClick={() => toggle(item)}
            >
              {on && <Check size={15} aria-hidden />}
              {t(item)}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm text-muted">{t('note')}</p>
    </section>
  );
}
