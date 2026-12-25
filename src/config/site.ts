import type { Locale } from '@/types/content';

/** 品牌信息的唯一出处。改名只需要改这里。 */
export const siteConfig = {
  brand: {
    'zh-CN': {
      name: '留盏灯',
      slogan: '掉出轨道之后，天没有塌下来。',
      description: '一处可以喘口气、说说话、理清下一步的安静角落。',
    },
    en: {
      name: 'Leave a Light On',
      slogan: "You left the track. The sky didn't fall.",
      description: 'A quiet place to breathe, let it out, and find your next step.',
    },
  } satisfies Record<Locale, { name: string; slogan: string; description: string }>,
  /** 对外地址，构建时由环境变量 SITE_URL 提供。 */
  url: process.env.SITE_URL || 'http://localhost:3000',
  /** 雏形阶段：不让搜索引擎收录示例内容。正式上线时改为 false。 */
  isPrototype: true,
};
