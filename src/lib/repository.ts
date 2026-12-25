import 'server-only';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { siteConfig } from '@/config/site';
import type {
  EchoLetter,
  GuideArticle,
  Locale,
  Provenance,
  QuizQuestion,
  ReplyLibrary,
  Story,
} from '@/types/content';

/**
 * 内容读取的唯一入口。Phase 2 换成 Supabase 时，只需要重写本文件的函数体。
 * 某语言没有内容时回退到中文，条目自身的 locale 会说明它的实际语言。
 */
const FALLBACK: Locale = 'zh-CN';
const ROOT = path.join(process.cwd(), 'content');

async function readCollection<T>(kind: string, locale: Locale): Promise<T[]> {
  const dir = path.join(ROOT, kind, locale);
  let files: string[] = [];
  try {
    files = (await readdir(dir)).filter((file) => file.endsWith('.json')).sort();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }
  return Promise.all(files.map(async (file) => JSON.parse(await readFile(path.join(dir, file), 'utf8')) as T));
}

async function readWithFallback<T>(kind: string, locale: Locale, key: (item: T) => string): Promise<T[]> {
  const localized = await readCollection<T>(kind, locale);
  if (locale === FALLBACK) return localized;
  const seen = new Set(localized.map(key));
  const fallback = await readCollection<T>(kind, FALLBACK);
  return [...localized, ...fallback.filter((item) => !seen.has(key(item)))];
}

async function readSingle<T>(kind: string, locale: Locale): Promise<T> {
  const [item] = await readCollection<T>(kind, locale);
  if (item) return item;
  const [fallback] = await readCollection<T>(kind, FALLBACK);
  if (!fallback) throw new Error(`Missing content: ${kind}`);
  return fallback;
}

const isVisible = (item: { provenance: Provenance }) => siteConfig.showExamples || item.provenance === 'contributed';

export async function getStories(locale: Locale): Promise<Story[]> {
  const stories = await readWithFallback<Story>('stories', locale, (story) => story.slug);
  return stories.filter(isVisible).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getStory(locale: Locale, slug: string): Promise<Story | undefined> {
  return (await getStories(locale)).find((story) => story.slug === slug);
}

export const getGuides = (locale: Locale) =>
  readWithFallback<GuideArticle>('guides', locale, (guide) => guide.slug);

export async function getGuide(locale: Locale, slug: string): Promise<GuideArticle | undefined> {
  return (await getGuides(locale)).find((guide) => guide.slug === slug);
}

export async function getLetters(locale: Locale): Promise<EchoLetter[]> {
  return (await readWithFallback<EchoLetter>('letters', locale, (letter) => letter.id)).filter(isVisible);
}

export const getReplyLibrary = (locale: Locale) => readSingle<ReplyLibrary>('replies', locale);
export const getQuiz = (locale: Locale) => readSingle<QuizQuestion[]>('quiz', locale);
