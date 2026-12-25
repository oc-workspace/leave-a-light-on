import { ArrowLeft } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { BreathingOrb } from '@/components/breathe/BreathingOrb';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/types/content';

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  const t = await getTranslations({ locale: (await params).locale, namespace: 'breathe' });
  return { title: t('title') };
}

export default async function BreathePage({ params }: Props) {
  setRequestLocale((await params).locale);
  const t = await getTranslations();
  return (
    <main id="main" className="page pb-20 pt-4">
      <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-ink">
        <ArrowLeft size={16} aria-hidden />
        {t('common.backHome')}
      </Link>
      <h1 className="sr-only">{t('breathe.title')}</h1>
      <BreathingOrb />
      <section className="mt-14" aria-labelledby="anchors">
        <h2 id="anchors" className="text-center font-sans text-sm font-normal text-muted">{t('breathe.anchorsTitle')}</h2>
        <ul className="mt-4 space-y-4 text-center font-serif text-xl leading-relaxed">
          {(t.raw('breathe.anchors') as string[]).map((line) => <li key={line} className="text-balance">{line}</li>)}
        </ul>
      </section>
    </main>
  );
}
