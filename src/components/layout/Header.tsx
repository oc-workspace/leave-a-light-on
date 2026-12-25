import { useLocale, useTranslations } from 'next-intl';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/types/content';
import { EmergencyPill } from './EmergencyPill';
import { LocaleSwitcher } from './LocaleSwitcher';
import { NavLinks } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale() as Locale;
  return (
    <header className="border-b border-line">
      <div className="page-wide flex flex-wrap items-center gap-x-6 gap-y-1 py-3">
        <Link href="/" className="font-serif text-xl font-semibold">
          {siteConfig.brand[locale].name}
        </Link>
        <nav aria-label={t('main')} className="order-last w-full md:order-none md:w-auto">
          <NavLinks />
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <LocaleSwitcher />
          <ThemeToggle />
          <EmergencyPill />
        </div>
      </div>
    </header>
  );
}
