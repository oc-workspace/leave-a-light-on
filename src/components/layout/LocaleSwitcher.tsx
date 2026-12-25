'use client';

import { useLocale, useTranslations } from 'next-intl';
import { getPathname, usePathname } from '@/i18n/navigation';

export function LocaleSwitcher() {
  const t = useTranslations('nav');
  const other = useLocale() === 'zh-CN' ? 'en' : 'zh-CN';
  // 用普通链接整页跳转：<html lang> 会一起更新，中文地址也保持无前缀。
  return (
    <a
      href={getPathname({ href: usePathname(), locale: other })}
      hrefLang={other}
      title={t('language')}
      className="grid min-h-11 min-w-11 place-items-center text-sm text-muted transition-colors duration-300 hover:text-ink"
    >
      <span lang={other}>{other === 'en' ? 'EN' : '中文'}</span>
    </a>
  );
}
