import { getLocale, getTranslations } from 'next-intl/server';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { getStories } from '@/lib/repository';
import type { Locale } from '@/types/content';
import { EmergencyPill } from './EmergencyPill';
import { LocaleSwitcher } from './LocaleSwitcher';
import { NavLinks, type NavItem } from './NavLinks';
import { ThemeToggle } from './ThemeToggle';

export async function Header() {
  const locale = (await getLocale()) as Locale;
  const [t, stories] = await Promise.all([getTranslations('nav'), getStories(locale)]);
  const items: NavItem[] = [
    ...(stories.length ? (['stories'] as const) : []),
    'vent',
    'guides',
    ...(siteConfig.submissionOpen ? (['submit'] as const) : []),
  ];
  return (
    <header className="border-b border-line">
      <div className="page-wide flex flex-wrap items-center gap-x-6 gap-y-1 py-3">
        <Link href="/" className="font-serif text-xl font-semibold">
          {siteConfig.brand[locale].name}
        </Link>
        <nav aria-label={t('main')} className="order-last w-full md:order-none md:w-auto">
          <NavLinks items={items} />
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
