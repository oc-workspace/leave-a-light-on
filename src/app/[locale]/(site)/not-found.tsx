import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations();
  return (
    <div className="page py-28 text-center">
      <h1 className="text-3xl">{t('notFound.title')}</h1>
      <p className="mt-3 text-muted">{t('notFound.text')}</p>
      <Link href="/" className="btn-primary mt-8">{t('common.backHome')}</Link>
    </div>
  );
}
