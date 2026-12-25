export type Locale = 'zh-CN' | 'en';

export const STORY_TAGS = [
  'probation',
  'left-big-tech',
  'cold-violence',
  'layoff',
  'gap-period',
  'career-pivot',
  'off-mainstream',
] as const;
export type StoryTag = (typeof STORY_TAGS)[number];

export const SITUATIONS = ['probation', 'put-down', 'family', 'stuck', 'tired'] as const;
export type Situation = (typeof SITUATIONS)[number];

export const SUPPORT_PREFERENCES = ['listen-only', 'peer-experience', 'next-steps'] as const;
export type SupportPreference = (typeof SUPPORT_PREFERENCES)[number];

/** 预设回信能提供的支持。过来人的经验只能来自真人，不预先编写。 */
export const REPLY_PREFERENCES = ['listen-only', 'next-steps'] as const satisfies readonly SupportPreference[];
export type ReplyPreference = (typeof REPLY_PREFERENCES)[number];

export const RESONANCES = ['meToo', 'thankYou', 'gaveCourage'] as const;
export type Resonance = (typeof RESONANCES)[number];

/** example = 编写的示例内容；contributed = 经审核的真实投稿。界面必须区分两者。 */
export type Provenance = 'example' | 'contributed';

export interface Tradeoff {
  incomeChange: string;
  recoveryDuration: string;
  lost: string;
  reclaimed: string;
}

export interface Story {
  slug: string;
  locale: Locale;
  provenance: Provenance;
  title: string;
  authorAlias: string;
  contextBadge: string;
  tags: StoryTag[];
  publishedAt: string;
  darkMoment: { summary: string; whatHappened: string; biggestFear: string };
  howSurvived: string;
  afterward: {
    timeElapsed: string;
    summary: string;
    currentLife: string;
    messageToPastSelf: string;
  };
  tradeoff: Tradeoff;
  followUp?: { dateLabel: string; update: string };
  /** 只记录真实发生过的共鸣。没有后端时保持 0，界面不会展示 0。 */
  initialResonance: Record<Resonance, number>;
}

export interface EchoLetter {
  id: string;
  locale: Locale;
  provenance: Provenance;
  situationTags: Situation[];
  senderAlias: string;
  sentAtLabel: string;
  ventText: string;
  supportPreference: SupportPreference;
  replyAuthorAlias: string;
  replyText: string;
}

export interface GuideArticle {
  slug: string;
  locale: Locale;
  title: string;
  subtitle: string;
  category: 'boundaries' | 'transition' | 'family' | 'mindset';
  readingMinutes: number;
  summary: string;
  /** 涉及劳动法等内容时为 true，页面会附上“非法律意见”说明。 */
  legalNote?: boolean;
  sections: { heading: string; body: string; checklist?: string[] }[];
}

export interface LinkRef {
  label: string;
  href: string;
}

export interface ReplyLibrary {
  openings: Record<Situation | 'none', string>;
  listenOnly: string;
  nextSteps: Record<Situation | 'none', { text: string; link: LinkRef }>;
  closing: string;
}

export interface QuizFinding {
  side: 'environment' | 'self';
  text: string;
  step?: { text: string; link?: LinkRef };
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { label: string; finding?: QuizFinding }[];
}

export interface Helpline {
  id: string;
  name: string;
  number: string;
  /** tel: 使用的纯数字号码；没有电话的入口留空并提供 url。 */
  tel?: string;
  url?: string;
  hours: string;
  note: string;
  source: string;
  checkedAt: string;
}

export interface StoryDraft {
  authorAlias: string;
  contextBadge: string;
  whatHappened: string;
  biggestFear: string;
  howSurvived: string;
  timeElapsed: string;
  currentLife: string;
  messageToPastSelf: string;
  tradeoff: Tradeoff;
  acceptFollowUp: boolean;
}
