import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ChineseOnlyNote } from '@/components/ui/Notes';
import { PageHeader } from '@/components/ui/PageHeader';
import { EchoWall } from '@/components/vent/EchoWall';
import { VentRoom } from '@/components/vent/VentRoom';
import { getLetters, getReplyLibrary, getStories } from '@/lib/repository';
import type { Locale } from '@/types/content';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations({ locale: (await params).locale, namespace: 'vent' });
  return { title: t('title'), description: t('intro') };
}

export default async function VentPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, letters, library, stories] = await Promise.all([
    getTranslations('vent'),
    getLetters(locale),
    getReplyLibrary(locale),
    getStories(locale),
  ]);
  return (
    <div className="page">
      <PageHeader title={t('title')} intro={t('intro')} />
      <ChineseOnlyNote />
      <VentRoom library={library} hasStories={stories.length > 0} />
      {letters.length > 0 && <EchoWall letters={letters} />}
    </div>
  );
}
