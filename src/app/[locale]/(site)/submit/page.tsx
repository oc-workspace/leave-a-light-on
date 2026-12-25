import { getTranslations, setRequestLocale } from 'next-intl/server';
import { SubmitWizard } from '@/components/submit/SubmitWizard';
import { ChineseOnlyNote } from '@/components/ui/Notes';
import { PageHeader } from '@/components/ui/PageHeader';
import type { Locale } from '@/types/content';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations({ locale: (await params).locale, namespace: 'submit' });
  return { title: t('title'), description: t('intro') };
}

export default async function SubmitPage({ params }: Props) {
  setRequestLocale((await params).locale);
  const t = await getTranslations('submit');
  return (
    <div className="page-wide">
      <PageHeader title={t('title')} intro={t('intro')}>
        <p className="mt-3 max-w-[640px] text-[15px] text-sage">{t('prototype')}</p>
      </PageHeader>
      <ChineseOnlyNote />
      <section id="covenant" className="mb-12 max-w-[720px] scroll-mt-6 rounded-2xl bg-paper-deep p-6">
        <h2 className="text-xl">{t('covenantTitle')}</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {(t.raw('covenant') as string[]).map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <SubmitWizard />
    </div>
  );
}
