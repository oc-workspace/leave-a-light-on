import { useTranslations } from 'next-intl';
import { siteConfig } from '@/config/site';
import { Link } from '@/i18n/navigation';

export function Footer() {
  const t = useTranslations('footer');
  const common = useTranslations('common');
  return (
    <footer className="mt-24 border-t border-line bg-paper-deep py-12 text-sm text-muted">
      <div className="page-wide grid gap-8 md:grid-cols-[1.4fr_1fr]">
        <div className="max-w-[520px] space-y-3">
          <p className="font-serif text-lg text-ink">{t('manifesto')}</p>
          <p>{t('disclaimer')}</p>
          {siteConfig.showExamples && <p>{common('exampleNote')}</p>}
        </div>
        {siteConfig.submissionOpen && (
          <div className="md:text-right">
            <Link href="/submit#covenant" className="link inline-block py-1.5">
              {t('covenant')}
            </Link>
          </div>
        )}
      </div>
    </footer>
  );
}
