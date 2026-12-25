import { ArrowRight, BookOpen, Feather, Signpost, Wind } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Whisper } from '@/components/home/Whisper';
import { StoryCard } from '@/components/stories/StoryCard';
import { ChineseOnlyNote } from '@/components/ui/Notes';
import { Link } from '@/i18n/navigation';
import { getStories, getWhispers } from '@/lib/repository';
import type { Locale } from '@/types/content';

const PATHS = [
  { key: 'breathe', icon: Wind },
  { key: 'vent', icon: Feather },
  { key: 'stories', icon: BookOpen },
  { key: 'guides', icon: Signpost },
] as const;

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, stories, whispers] = await Promise.all([getTranslations('home'), getStories(locale), getWhispers(locale)]);
  return (
    <>
      <section className="page-wide pb-12 pt-14 sm:pt-24">
        <h1 className="max-w-[16em] text-[2rem] sm:text-5xl sm:leading-tight">{t('title')}</h1>
        <p className="mt-6 max-w-[600px] text-lg text-muted">{t('subtitle')}</p>
      </section>
      <nav aria-labelledby="paths" className="page-wide">
        <h2 id="paths" className="text-xl">{t('pathsTitle')}</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {PATHS.map(({ key, icon: Icon }) => (
            <li key={key}>
              <Link
                href={`/${key}`}
                className={`flex h-full items-start gap-4 rounded-2xl p-5 transition-opacity duration-300 hover:opacity-80 ${
                  key === 'breathe' ? 'bg-clay-soft' : 'bg-paper-deep'
                }`}
              >
                <Icon size={22} strokeWidth={1.5} aria-hidden className={`mt-1 shrink-0 ${key === 'breathe' ? 'text-clay' : 'text-sage'}`} />
                <span>
                  <span className="block font-serif text-lg font-semibold">{t(`paths.${key}.title`)}</span>
                  <span className="block text-[15px] text-muted">{t(`paths.${key}.text`)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <section className="page-wide mt-24" aria-labelledby="featured">
        <h2 id="featured" className="mb-6 text-2xl">{t('featured')}</h2>
        <ChineseOnlyNote />
        <ul className="grid gap-5 md:grid-cols-3">
          {stories.slice(0, 3).map((story) => <li key={story.slug}><StoryCard story={story} /></li>)}
        </ul>
        <Link href="/stories" className="link mt-6 inline-flex items-center gap-2 py-2">
          {t('allStories')}
          <ArrowRight size={16} aria-hidden />
        </Link>
      </section>
      <Whisper lines={whispers} />
    </>
  );
}
