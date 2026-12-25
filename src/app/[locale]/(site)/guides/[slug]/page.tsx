import { ArrowLeft } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { GuideChecklist } from '@/components/guides/GuideChecklist';
import { ChineseOnlyNote } from '@/components/ui/Notes';
import { Prose } from '@/components/ui/Prose';
import { Link } from '@/i18n/navigation';
import { getGuide, getGuides } from '@/lib/repository';
import type { Locale } from '@/types/content';

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  return (await getGuides(params.locale as Locale)).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const guide = await getGuide(locale, slug);
  return guide ? { title: guide.title, description: guide.summary } : {};
}

export default async function GuidePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const [t, guide] = await Promise.all([getTranslations('guides'), getGuide(locale, slug)]);
  if (!guide) notFound();
  return (
    <div className="page pt-8">
      <Link href="/guides" className="link inline-flex items-center gap-2 py-2 text-sm">
        <ArrowLeft size={16} aria-hidden />
        {t('back')}
      </Link>
      <article lang={guide.locale}>
        <header className="pb-10 pt-6">
          <h1 className="text-3xl sm:text-4xl">{guide.title}</h1>
          <p className="mt-2 font-serif text-xl text-muted">{guide.subtitle}</p>
          <p className="mt-5">{guide.summary}</p>
        </header>
        <ChineseOnlyNote />
        <div className="space-y-12">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl">{section.heading}</h2>
              <Prose className="mt-4" text={section.body} />
              {section.checklist && <GuideChecklist items={section.checklist} />}
            </section>
          ))}
        </div>
        <footer className="mt-12 space-y-2 border-t border-line pt-6 text-sm text-muted">
          <p>{t('checklistNote')}</p>
          {guide.legalNote && <p>{t('legalNote')}</p>}
        </footer>
      </article>
    </div>
  );
}
