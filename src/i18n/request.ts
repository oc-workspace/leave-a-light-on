import { hasLocale } from 'next-intl';
import { getRequestConfig } from 'next-intl/server';
import base from '../../messages/zh-CN.json';
import { routing } from './routing';
import { mergeMessages } from './merge';

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const messages =
    locale === routing.defaultLocale
      ? base
      : mergeMessages(base, (await import(`../../messages/${locale}.json`)).default);
  return { locale, messages, timeZone: 'Asia/Shanghai' };
});
