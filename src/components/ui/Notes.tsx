import { useLocale, useTranslations } from 'next-intl';

export function ExampleTag() {
  const t = useTranslations('common');
  return (
    <span className="rounded-full border border-line px-2 py-0.5 text-xs leading-normal text-muted">
      {t('exampleTag')}
    </span>
  );
}

export function ExampleNote() {
  const t = useTranslations('common');
  return <p className="text-sm text-muted">{t('exampleNote')}</p>;
}

/** 当前语言还没有译文时给出说明；中文页面不显示。 */
export function ChineseOnlyNote() {
  const t = useTranslations('common');
  if (useLocale() === 'zh-CN') return null;
  return <p className="mb-8 rounded-xl bg-paper-deep px-4 py-3 text-sm text-muted">{t('chineseOnly')}</p>;
}
