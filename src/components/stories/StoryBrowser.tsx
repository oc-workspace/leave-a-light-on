'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { STORY_TAGS, type Story, type StoryTag } from '@/types/content';
import { StoryCard } from './StoryCard';

export function StoryBrowser({ stories }: { stories: Story[] }) {
  const t = useTranslations('stories');
  const [selected, setSelected] = useState<StoryTag[]>([]);
  const visible = selected.length
    ? stories.filter((story) => story.tags.some((tag) => selected.includes(tag)))
    : stories;

  const toggle = (tag: StoryTag) =>
    setSelected((current) => (current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]));

  return (
    <>
      <div role="group" aria-label={t('filterLabel')} className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={!selected.length}
          className={`chip ${selected.length ? '' : 'chip-on'}`}
          onClick={() => setSelected([])}
        >
          {t('all')}
        </button>
        {STORY_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={selected.includes(tag)}
            className={`chip ${selected.includes(tag) ? 'chip-on' : ''}`}
            onClick={() => toggle(tag)}
          >
            {t(`tags.${tag}`)}
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {t('count', { count: visible.length })}
      </p>
      <ul className="mt-3 grid gap-5 md:grid-cols-2">
        {visible.map((story) => (
          <li key={story.slug} className="fade-in">
            <StoryCard story={story} />
          </li>
        ))}
      </ul>
    </>
  );
}
