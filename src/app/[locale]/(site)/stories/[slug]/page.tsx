import { ArrowLeft } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ResonanceBar } from '@/components/stories/ResonanceBar';
import { TimelineView } from '@/components/stories/TimelineView';
import { ChineseOnlyNote, ExampleNote } from '@/components/ui/Notes';
import { Link } from '@/i18n/navigation';
import { getStories, getStory } from '@/lib/repository';
import type { Locale } from '@/types/content';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  return (await getStories(params.locale as Locale)).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const story = await getStory(locale, slug);
  return story ? { title: story.title, description: story.afterward.summary } : {};
}

export default async function StoryPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const [t, story] = await Promise.all([getTranslations('stories'), getStory(locale, slug)]);
  if (!story) notFound();
  return (
    <div className="page pt-8">
      <Link href="/stories" className="link inline-flex items-center gap-2 py-2 text-sm">
        <ArrowLeft size={16} aria-hidden />
        {t('back')}
      </Link>
      <article lang={story.locale}>
        <header className="pb-12 pt-6">
          <h1 className="text-3xl sm:text-4xl">{story.title}</h1>
          <p className="mt-4 text-muted"><span className="text-ink">{story.authorAlias}</span> {story.contextBadge}</p>
          {story.provenance === 'example' && <div className="mt-2"><ExampleNote /></div>}
        </header>
        <ChineseOnlyNote />
        <TimelineView story={story} />
      </article>
      <ResonanceBar slug={story.slug} />
    </div>
  );
}
