import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { HelplineList } from '../breathe/HelplineList';

export function SafetyBanner() {
  const t = useTranslations('safety');
  return (
    <section role="status" className="fade-in mb-6 rounded-2xl bg-clay-soft p-5 sm:p-6">
      <h2 className="text-xl">{t('title')}</h2>
      <p className="mt-2">{t('text')}</p>
      <HelplineList />
      <Link href="/breathe" target="_blank" className="link mt-3 inline-block py-2">
        {t('breathe')}
      </Link>
      <p className="mt-1 text-sm text-muted">{t('privacy')}</p>
    </section>
  );
}
