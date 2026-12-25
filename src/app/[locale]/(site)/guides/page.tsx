import { getTranslations, setRequestLocale } from 'next-intl/server';
import { FiveYearPerspectiveTool } from '@/components/guides/FiveYearPerspectiveTool';
import { SystemVsSelfTool } from '@/components/guides/SystemVsSelfTool';
import { ChineseOnlyNote } from '@/components/ui/Notes';
import { PageHeader } from '@/components/ui/PageHeader';
import { Link } from '@/i18n/navigation';
import { getGuides, getQuiz } from '@/lib/repository';
import type { Locale } from '@/types/content';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations({ locale: (await params).locale, namespace: 'guides' });
  return { title: t('title'), description: t('intro') };
}

export default async function GuidesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, guides, quiz] = await Promise.all([getTranslations('guides'), getGuides(locale), getQuiz(locale)]);
  return (
    <div className="page">
      <PageHeader title={t('title')} intro={t('intro')} />
      <ChineseOnlyNote />
      <section aria-labelledby="articles">
        <h2 id="articles" className="text-2xl">{t('articlesTitle')}</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {guides.map((guide) => (
            <li key={guide.slug} lang={guide.locale}>
              <Link href={`/guides/${guide.slug}`} className="group block py-5">
                <span className="block font-serif text-lg font-semibold transition-colors duration-300 group-hover:text-sage">{guide.title}</span>
                <span className="block">{guide.subtitle}</span>
                <span className="block text-sm text-muted">
                  {t(`categories.${guide.category}`)} · {t('minutes', { minutes: guide.readingMinutes })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="tools" className="mt-20">
        <h2 id="tools" className="text-2xl">{t('toolsTitle')}</h2>
        <div id="quiz" className="mt-5 scroll-mt-6 rounded-2xl border border-line bg-card p-6 sm:p-8">
          <SystemVsSelfTool questions={quiz} />
        </div>
        <div id="five-year" className="mt-6 scroll-mt-6 rounded-2xl border border-line bg-card p-6 sm:p-8">
          <FiveYearPerspectiveTool />
        </div>
      </section>
    </div>
  );
}
