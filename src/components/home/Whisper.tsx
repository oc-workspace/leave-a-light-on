'use client';

import { RefreshCw } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export function Whisper({ lines }: { lines: string[] }) {
  const t = useTranslations('home');
  const [index, setIndex] = useState(0);
  return (
    <section aria-labelledby="whisper" className="page py-20 text-center">
      <h2 id="whisper" className="font-sans text-sm font-normal text-muted">
        {t('whisperLabel')}
      </h2>
      <p key={index} aria-live="polite" className="fade-in mt-4 min-h-24 font-serif text-2xl leading-relaxed">
        {lines[index]}
      </p>
      <button type="button" className="btn-quiet mt-4" onClick={() => setIndex((index + 1) % lines.length)}>
        <RefreshCw size={16} aria-hidden />
        {t('whisperNext')}
      </button>
    </section>
  );
}
