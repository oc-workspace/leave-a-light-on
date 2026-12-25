import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { helplines } from '../src/config/helplines.ts';
import { siteConfig } from '../src/config/site.ts';
import { mergeMessages } from '../src/i18n/merge.ts';
import { findIdentityHints } from '../src/lib/anonymize.ts';
import { SITUATIONS, STORY_TAGS } from '../src/types/content.ts';

const root = new URL('../', import.meta.url);
const read = (file: string) => JSON.parse(readFileSync(new URL(file, root), 'utf8'));
const collection = (kind: string) =>
  readdirSync(new URL(`content/${kind}/zh-CN/`, root)).map((file) => read(`content/${kind}/zh-CN/${file}`));

const stories = collection('stories');
const guides = collection('guides');
const letters = collection('letters');
const keys = (value: any, prefix = ''): string[] =>
  Object.entries(value).flatMap(([key, child]) =>
    child && typeof child === 'object' && !Array.isArray(child) ? keys(child, `${prefix}${key}.`) : [prefix + key],
  );

test('种子内容数量与必填结构', () => {
  assert.equal(stories.length, 6);
  assert.equal(guides.length, 4);
  assert.equal(letters.length, 4);
  assert.ok(stories.some((story) => story.followUp));
  for (const tag of STORY_TAGS) assert.ok(stories.some((story) => story.tags.includes(tag)), tag);
  for (const guide of guides) assert.ok(guide.sections.some((section: any) => section.checklist?.length), guide.slug);
  for (const letter of letters) for (const tag of letter.situationTags) assert.ok(SITUATIONS.includes(tag), tag);
});

test('示例内容不得伪造共鸣数，也不含可识别信息', () => {
  for (const item of [...stories, ...letters]) {
    assert.ok(['example', 'contributed'].includes(item.provenance));
    assert.deepEqual(findIdentityHints(JSON.stringify(item)), [], item.slug ?? item.id);
  }
  for (const story of stories.filter((item) => item.provenance === 'example'))
    assert.deepEqual(story.initialResonance, { meToo: 0, thankYou: 0, gaveCourage: 0 });
});

test('回信与自测里的站内链接都有效', () => {
  const visible = stories.filter((story) => siteConfig.showExamples || story.provenance === 'contributed');
  const pages = new Set([
    '/breathe', '/guides', '/vent',
    ...(visible.length ? ['/stories'] : []),
    ...(siteConfig.submissionOpen ? ['/submit'] : []),
    ...visible.map((story) => `/stories/${story.slug}`),
    ...guides.map((guide) => `/guides/${guide.slug}`),
  ]);
  const text = JSON.stringify([collection('replies'), collection('quiz')]);
  const hrefs = [...text.matchAll(/"href":"([^"#]+)/g)].map((match) => match[1]);
  assert.ok(hrefs.length >= 6);
  for (const href of hrefs) assert.ok(pages.has(href), href);
});

test('热线：拨号号码与展示号码一致，中文热线有来源和核对日期', () => {
  for (const line of Object.values(helplines).flat()) {
    if (line.tel) assert.equal(line.number.replace(/\D/g, ''), line.tel, line.id);
    else assert.ok(line.url, line.id);
  }
  for (const line of helplines['zh-CN']) assert.ok(line.source && line.checkedAt, line.id);
});

test('英文词典没有多余的键，缺失的键回退到中文', () => {
  const zh = read('messages/zh-CN.json');
  const en = read('messages/en.json');
  const known = new Set(keys(zh));
  for (const key of keys(en)) assert.ok(known.has(key), key);
  const merged = mergeMessages(zh, en);
  assert.equal(merged.nav.stories, 'Stories');
  assert.equal(merged.submit.title, zh.submit.title);
});
