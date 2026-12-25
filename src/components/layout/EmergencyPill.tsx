import { LampDesk } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export function EmergencyPill() {
  const t = useTranslations('nav');
  return (
    <Link
      href="/breathe"
      className="ml-1 inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full bg-clay-soft px-4 text-sm text-clay transition-opacity duration-300 hover:opacity-80"
    >
      <LampDesk size={16} aria-hidden />
      {t('emergency')}
    </Link>
  );
}
