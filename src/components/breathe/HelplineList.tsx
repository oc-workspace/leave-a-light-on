import { ExternalLink, Phone } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { helplines } from '@/config/helplines';
import type { Locale } from '@/types/content';
import { CopyButton } from '../ui/CopyButton';

export function HelplineList() {
  const t = useTranslations('helplines');
  const locale = useLocale() as Locale;
  return (
    <div>
      <ul className="divide-y divide-line">
        {helplines[locale].map((line) => (
          <li key={line.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4">
            <div className="min-w-[200px] flex-1">
              <p className="font-medium">{line.name}</p>
              <p className="text-sm text-muted">{line.hours}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {line.tel ? (
                <>
                  <a href={`tel:${line.tel}`} className="btn-primary" aria-label={t('call', { number: line.number })}>
                    <Phone size={16} aria-hidden />
                    {line.number}
                  </a>
                  <CopyButton text={line.number} describe={line.number} />
                </>
              ) : (
                <a href={line.url} target="_blank" rel="noreferrer" className="btn-primary">
                  <ExternalLink size={16} aria-hidden />
                  {t('visit')}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm">{t('emergency')}</p>
    </div>
  );
}
