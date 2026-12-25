import { useTranslations } from 'next-intl';
import type { EchoLetter } from '@/types/content';
import { ExampleTag } from '../ui/Notes';
import { Prose } from '../ui/Prose';

export function EchoWall({ letters }: { letters: EchoLetter[] }) {
  const t = useTranslations('vent');
  return (
    <section className="mt-24" aria-labelledby="echo">
      <h2 id="echo" className="text-2xl">{t('echo.title')}</h2>
      <p className="mt-2 text-muted">{t('echo.intro')}</p>
      <ul className="mt-8 space-y-8">
        {letters.map((letter) => (
          <li key={letter.id} lang={letter.locale} className="overflow-hidden rounded-2xl border border-line">
            <div className="bg-card p-6">
              <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
                <span className="text-ink">{letter.senderAlias}</span>
                <span>{letter.sentAtLabel}</span>
                {letter.provenance === 'example' && <ExampleTag />}
              </p>
              <Prose className="mt-3" text={letter.ventText} />
              <p className="mt-3 text-sm text-muted">{t(`letter.preferences.${letter.supportPreference}`)}</p>
            </div>
            <div className="bg-sage-soft p-6">
              <p className="text-sm text-muted">{t('echo.reply')} · {letter.replyAuthorAlias}</p>
              <Prose className="mt-3 font-serif" text={letter.replyText} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
