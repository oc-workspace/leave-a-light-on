import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { StoryBrowser } from '@/components/stories/StoryBrowser';
import { ChineseOnlyNote, ExampleNote } from '@/components/ui/Notes';
import { PageHeader } from '@/components/ui/PageHeader';
import { getStories } from '@/lib/repository';
import type { Locale } from '@/types/content';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations({ locale: (await params).locale, namespace: 'stories' });
  return { title: t('title'), description: t('intro') };
}

export default async function StoriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, stories] = await Promise.all([getTranslations('stories'), getStories(locale)]);
  if (!stories.length) notFound();
  return (
    <div className="page-wide">
      <PageHeader title={t('title')} intro={t('intro')}>
        {stories.some((story) => story.provenance === 'example') && <div className="mt-3"><ExampleNote /></div>}
      </PageHeader>
      <ChineseOnlyNote />
      <StoryBrowser stories={stories} />
    </div>
  );
}
