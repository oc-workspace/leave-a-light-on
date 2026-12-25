import type { Locale } from '@/types/content';

/** 品牌信息的唯一出处。改名只需要改这里。 */
export const siteConfig = {
  brand: {
    'zh-CN': {
      name: '留盏灯',
      slogan: '这盏灯，是给你留的。',
      description: '一处可以喘口气、说说话、理清下一步的安静角落。',
    },
    en: {
      name: 'Leave a Light On',
      slogan: 'This light was left on for you.',
      description: 'A quiet place to breathe, let it out, and find your next step.',
    },
  } satisfies Record<Locale, { name: string; slogan: string; description: string }>,
  /** 对外地址，构建时由环境变量 SITE_URL 提供。 */
  url: process.env.SITE_URL || 'http://localhost:3000',
  /** 雏形阶段：不让搜索引擎收录。正式上线时改为 false。 */
  isPrototype: true,
  /** 是否显示编写的示例样本与信件。关闭时只显示真实投稿；一篇都没有时，样本馆与回声墙不出现。 */
  showExamples: false,
  /** 投稿能真正保存之后再改为 true。关闭时不展示投稿入口与收录公约。 */
  submissionOpen: false,
};
