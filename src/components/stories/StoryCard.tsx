import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Story } from '@/types/content';
import { ExampleTag } from '../ui/Notes';

export function StoryCard({ story }: { story: Story }) {
  const t = useTranslations('stories');
  const resonance = Object.values(story.initialResonance).reduce((sum, count) => sum + count, 0);
  return (
    <article
      lang={story.locale}
      className="relative flex h-full flex-col rounded-2xl border border-line bg-card p-6 transition-colors duration-300 focus-within:border-sage hover:border-sage"
    >
      <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
        <span className="text-ink">{story.authorAlias}</span>
        {story.provenance === 'example' && <ExampleTag />}
        <span className="w-full">{story.contextBadge}</span>
      </p>
      <h3 className="mt-3 text-xl">
        <Link href={`/stories/${story.slug}`} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none">
          {story.title}
        </Link>
      </h3>
      <dl className="mt-4 flex-1 space-y-4 text-[15px]">
        <div>
          <dt className="text-sm text-clay">{t('darkMoment')}</dt>
          <dd className="text-muted">{story.darkMoment.summary}</dd>
        </div>
        <div>
          <dt className="text-sm text-sage">{story.afterward.timeElapsed}</dt>
          <dd>{story.afterward.summary}</dd>
        </div>
      </dl>
      <p className="mt-5 flex flex-wrap gap-x-3 text-sm text-muted">
        {story.tags.map((tag) => (
          <span key={tag}>{t(`tags.${tag}`)}</span>
        ))}
        {resonance > 0 && <span className="ml-auto">{t('resonanceCount', { count: resonance })}</span>}
      </p>
    </article>
  );
}
