import { useTranslations } from 'next-intl';
import type { Tradeoff } from '@/types/content';

export function TradeoffPanel({ tradeoff }: { tradeoff: Tradeoff }) {
  const t = useTranslations('stories.tradeoff');
  return (
    <section className="rounded-2xl bg-paper-deep p-6">
      <h2 className="text-xl">{t('title')}</h2>
      <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {(['incomeChange', 'recoveryDuration', 'lost', 'reclaimed'] as const).map((key) => (
          <div key={key}>
            <dt className="text-sm text-muted">{t(key)}</dt>
            <dd className="break-words">{tradeoff[key]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
