'use client';

import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';

export type NavItem = 'stories' | 'vent' | 'guides' | 'submit';

export function NavLinks({ items }: { items: NavItem[] }) {
  const t = useTranslations('nav');
  const pathname = usePathname();
  return (
    <ul className="flex gap-x-6 md:gap-x-4">
      {items.map((item) => {
        const active = pathname === `/${item}` || pathname.startsWith(`/${item}/`);
        return (
          <li key={item}>
            <Link
              href={`/${item}`}
              aria-current={active ? 'page' : undefined}
              className={`inline-flex min-h-11 items-center whitespace-nowrap text-[15px] transition-colors duration-300 hover:text-sage ${
                active ? 'text-ink underline decoration-sage decoration-2 underline-offset-8' : 'text-muted'
              }`}
            >
              {t(item)}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
