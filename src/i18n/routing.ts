import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['zh-CN', 'en'],
  defaultLocale: 'zh-CN',
  localePrefix: 'as-needed',
  // 英文目前只是占位，不按浏览器语言自动跳转，由用户主动切换。
  localeDetection: false,
});
