/**
 * 本地高危表达检测。文字不会离开浏览器。
 * 宁可多浮现一次卡片，也不要漏掉；但“累死了”“笑死”这类口语不应触发。
 */
const PATTERNS: RegExp[] = [
  /自杀|自尽|轻生|寻死|寻短见|自残|自伤|割腕|割手腕|上吊|跳楼|跳桥|跳河|烧炭|遗书|遗言/,
  /(不想|不愿意?|没法|没办法|不配|不该|不值得)(再|继续)*活/,
  /活(不下去|够了|腻了|着没(有)?(什么)?(意思|意义)|着(好|太)?累)/,
  /(不如|还不如|干脆|只想|真想|好想|很想|想要|想)(去|让自己|一)?死(?!你|磕|守|记|撑)/,
  /死了(算了|就好|就解脱|一了百了)|一了百了|一死了之/,
  /(结束|了结|放弃)(掉|了)?(我|自己)?(的|这条|这一)?(生命|性命|一生|命)/,
  /(伤害|弄死|杀了?|杀死)(我)?自己/,
  /(吞|吃|攒)(了|下)?(一?整?瓶|很多|大量|一把)的?(安眠药|药)|吞(了|下)?安眠药/,
  /(想|好想|只想|真想)(要)?(永远|彻底)(地)?(消失|睡过去|离开)|(永远|再也)(不|别)(要|想)?醒/,
  /(从|想)(楼|桥|阳台|天台)(上|顶)?(跳|往下)/,
  /suicid|killmyself|endmylife|endingmylife|wanttodie|wannadie|hurtmyself|selfharm|cutmyself|betteroffdead|dontwanttolive/,
];

export function detectCrisis(text: string): boolean {
  const normalized = text.toLowerCase().replace(/[\s\p{P}\p{S}]/gu, '');
  return PATTERNS.some((pattern) => pattern.test(normalized));
}
