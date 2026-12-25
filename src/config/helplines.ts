import type { Helpline, Locale } from '@/types/content';

/**
 * 只供安全卡片使用：写出自伤或轻生表达时才出现，不作为页面模块常驻展示。
 * 错误的号码会造成真实伤害。修改时必须更新 source 与 checkedAt；
 * 正式上线前需要人工逐一拨测。
 */
export const helplines: Record<Locale, Helpline[]> = {
  'zh-CN': [
    {
      id: 'cn-12356',
      name: '全国统一心理援助热线',
      number: '12356',
      tel: '12356',
      hours: '各地时段不同，每天不少于 18 小时',
      note: '由国家卫生健康委设置，接通所在地的热线',
      source: 'https://www.news.cn/politics/20250508/b45e439c15bb4732858ad5c7640e9ba9/c.html',
      checkedAt: '2026-12-25',
    },
    {
      id: 'cn-hope24',
      name: '希望24热线',
      number: '400-161-9995',
      tel: '4001619995',
      hours: '24 小时',
      note: '非营利的志愿者危机干预热线',
      source: 'https://findahelpline.com/zh-CN/countries/cn',
      checkedAt: '2026-12-25',
    },
    {
      id: 'cn-beijing',
      name: '北京市心理援助热线',
      number: '010-82951332',
      tel: '01082951332',
      hours: '24 小时',
      note: '设在北京回龙观医院（北京心理危机研究与干预中心）',
      source: 'https://finance.sina.cn/2023-09-10/detail-imzmfwix9838355.d.html',
      checkedAt: '2026-12-25',
    },
  ],
  en: [
    {
      id: 'us-988',
      name: 'US · 988 Suicide & Crisis Lifeline',
      number: '988',
      tel: '988',
      hours: '24/7',
      note: 'Call or text, free',
      source: 'https://988lifeline.org',
      checkedAt: '',
    },
    {
      id: 'uk-samaritans',
      name: 'UK & Ireland · Samaritans',
      number: '116 123',
      tel: '116123',
      hours: '24/7',
      note: 'Free to call',
      source: 'https://www.samaritans.org',
      checkedAt: '',
    },
    {
      id: 'uk-111',
      name: 'UK · NHS 111',
      number: '111',
      tel: '111',
      hours: '24/7',
      note: 'Urgent mental health support',
      source: 'https://111.nhs.uk',
      checkedAt: '',
    },
    {
      id: 'intl-findahelpline',
      name: 'Everywhere else · Find A Helpline',
      number: 'findahelpline.com',
      url: 'https://findahelpline.com',
      hours: 'Directory',
      note: 'Verified helplines by country',
      source: 'https://findahelpline.com',
      checkedAt: '',
    },
  ],
};
