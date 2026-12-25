export type IdentityHint = 'phone' | 'email' | 'handle' | 'company';

const COMPANY =
  /有限公司|股份公司|字节跳动|抖音|腾讯|阿里巴巴|蚂蚁集团|百度|美团|京东|拼多多|华为|小米|网易|快手|滴滴|小红书|哔哩哔哩|携程|微软|谷歌|亚马逊|特斯拉|麦肯锡|普华永道|德勤|毕马威|安永/;

/** 提醒投稿者可能遗漏的可识别信息。只提示，不拦截。 */
export function findIdentityHints(text: string): IdentityHint[] {
  const hints: IdentityHint[] = [];
  if (/(?<!\d)1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}(?!\d)/.test(text)) hints.push('phone');
  if (/[\w.+-]+@[\w-]+\.[\w.]+/.test(text)) hints.push('email');
  if (/(微信|vx|wechat|qq)号?\s*[:：是]?\s*[a-z0-9_-]{5,}/i.test(text)) hints.push('handle');
  if (COMPANY.test(text)) hints.push('company');
  return hints;
}
