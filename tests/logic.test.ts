import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isAuthorized } from '../src/lib/access.ts';
import { findIdentityHints } from '../src/lib/anonymize.ts';
import { composeReply } from '../src/lib/reply.ts';
import { summarizeQuiz } from '../src/lib/quiz.ts';
import { detectCrisis } from '../src/lib/safety.ts';
import { readFileSync } from 'node:fs';

const load = (file: string) => JSON.parse(readFileSync(new URL(`../content/${file}`, import.meta.url), 'utf8'));

test('高危表达会触发安全卡片', () => {
  for (const text of [
    '我不想活了', '我 不 想 活 了', '不想再活下去', '真的想死', '我想去死', '好想死。', '活着没意思', '活着没有什么意义',
    '想过跳楼', '我割腕过', '想结束自己的生命', '想结束这一切，结束我的生命', '不如死了算了', '一了百了', '想永远睡过去',
    '再也不想醒来', '我写好了遗书', '活不下去了', '想伤害自己', '吞了一整瓶安眠药', '想从楼上跳下去',
    'I want to die', 'thinking about suicide', "I don't want to live",
  ]) assert.equal(detectCrisis(text), true, text);
});

test('日常口语不会触发', () => {
  for (const text of [
    '今天累死了', '笑死我了', '想死你了', '烦死了这个周报', '老板气死我了', '不想上班', '活太多了干不完',
    '这个项目结束了', '死记硬背', '我好累，不想说话', '生活没意思的时候就看书', '失眠，吃了安眠药还是睡不着', '跳槽',
  ]) assert.equal(detectCrisis(text), false, text);
});

test('脱敏提示识别联系方式与公司名', () => {
  assert.deepEqual(findIdentityHints('我在某头部大厂待了三年，薪资降了30%'), []);
  assert.deepEqual(findIdentityHints('电话 138 0000 0000，邮箱 a@b.com'), ['phone', 'email']);
  assert.deepEqual(findIdentityHints('微信：abc_12345，在腾讯工作'), ['handle', 'company']);
});

test('“只听”模式的回信没有建议和链接', () => {
  const library = load('replies/zh-CN/replies.json');
  const reply = composeReply(library, ['tired'], 'listen-only');
  assert.equal(reply.link, undefined);
  assert.deepEqual(reply.paragraphs, [library.openings.tired, library.listenOnly]);
  assert.ok(composeReply(library, [], 'next-steps').link);
  assert.equal(composeReply(library, ['stuck', 'tired', 'family'], 'peer-experience').paragraphs.length, 4);
});

test('自测结果归类，并把身体状况放在最前', () => {
  const quiz = load('quiz/zh-CN/system-or-self.json');
  const worst = summarizeQuiz(quiz, quiz.map(() => 0));
  assert.ok(worst.environment.length && worst.self.length);
  assert.equal(worst.steps.length, 3);
  assert.equal(worst.steps[0].link?.href, '/breathe');
  assert.equal(summarizeQuiz(quiz, [1, 1, 2, 2, 2, 1, 2]).steps.length, 0);
});

test('访问密码：只有正确的用户名和密码能通过', () => {
  const basic = (value: string) => `Basic ${Buffer.from(value).toString('base64')}`;
  assert.equal(isAuthorized(basic('lamp:secret'), 'lamp', 'secret'), true);
  for (const header of [null, '', 'Basic', 'Bearer secret', basic('lamp:'), basic('lamp:wrong'), basic('x:secret'), basic('secret')])
    assert.equal(isAuthorized(header, 'lamp', 'secret'), false, String(header));
});
