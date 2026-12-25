import { useTranslations } from 'next-intl';
import type { Story } from '@/types/content';
import { Prose } from '../ui/Prose';
import { TradeoffPanel } from './TradeoffPanel';

type TimelineStory = Pick<Story, 'darkMoment' | 'howSurvived' | 'afterward' | 'tradeoff' | 'followUp'>;

export function TimelineView({ story }: { story: TimelineStory }) {
  const t = useTranslations('stories');
  return (
    <div className="space-y-14">
      <section>
        <h2 className="text-2xl text-clay">{t('fellApart')}</h2>
        <Prose className="mt-4" text={story.darkMoment.whatHappened} />
        <div className="mt-6 rounded-2xl bg-clay-soft p-5">
          <h3 className="font-sans text-sm font-normal text-clay">{t('biggestFear')}</h3>
          <Prose className="mt-1" text={story.darkMoment.biggestFear} />
        </div>
      </section>
      <section>
        <h2 className="text-2xl">{t('howSurvived')}</h2>
        <Prose className="mt-4" text={story.howSurvived} />
      </section>
      <section>
        <h2 className="text-2xl text-sage">{t('afterward')}</h2>
        <p className="mt-1 text-sm text-muted">{story.afterward.timeElapsed}</p>
        <Prose className="mt-4" text={story.afterward.currentLife} />
      </section>
      <TradeoffPanel tradeoff={story.tradeoff} />
      {story.afterward.messageToPastSelf && (
        <section className="text-center">
          <h2 className="font-sans text-sm font-normal text-muted">{t('toPastSelf')}</h2>
          <Prose className="mt-3 font-serif text-xl leading-loose" text={story.afterward.messageToPastSelf} />
        </section>
      )}
      {story.followUp && (
        <section className="rounded-2xl bg-sage-soft p-6">
          <h2 className="text-xl">{t('followUp')}</h2>
          <p className="text-sm text-muted">{story.followUp.dateLabel}</p>
          <Prose className="mt-3" text={story.followUp.update} />
        </section>
      )}
    </div>
  );
}
