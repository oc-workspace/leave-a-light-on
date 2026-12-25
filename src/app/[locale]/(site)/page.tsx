import { Feather, Signpost, Wind } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/types/content';

const ACTIONS = [
  { key: 'vent', icon: Feather, card: 'bg-sage-soft', tint: 'text-sage', item: '' },
  { key: 'breathe', icon: Wind, card: 'bg-clay-soft', tint: 'text-clay', item: '' },
  { key: 'guides', icon: Signpost, card: 'bg-paper-deep', tint: 'text-sage', item: 'sm:col-span-2' },
] as const;

export default async function HomePage({ params }: { params: Promise<{ locale: Locale }> }) {
  setRequestLocale((await params).locale);
  const t = await getTranslations('home');
  return (
    <div className="page pt-10 sm:pt-20">
      <article>
        <h1 className="text-[2rem] sm:text-5xl sm:leading-tight">{t('title')}</h1>
        <div className="mt-8 space-y-5 font-serif text-[17px] leading-loose sm:text-lg sm:leading-loose">
          {(t.raw('letter') as string[]).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <p className="mt-6 text-sm text-muted">{t('written')}</p>
      </article>
      <nav aria-label={t('actionsLabel')} className="mt-12">
        <ul className="grid gap-3 sm:grid-cols-2">
          {ACTIONS.map(({ key, icon: Icon, card, tint, item }) => (
            <li key={key} className={item}>
              <Link
                href={`/${key}`}
                className={`flex h-full items-start gap-4 rounded-2xl p-5 transition-opacity duration-300 hover:opacity-80 ${card}`}
              >
                <Icon size={22} strokeWidth={1.5} aria-hidden className={`mt-1 shrink-0 ${tint}`} />
                <span>
                  <span className="block font-serif text-lg font-semibold">{t(`actions.${key}.title`)}</span>
                  <span className="block text-[15px] text-muted">{t(`actions.${key}.text`)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
