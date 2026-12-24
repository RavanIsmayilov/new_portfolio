import { useTranslations } from 'next-intl';
import { SplitSection } from '@/components/ui/split-section';
import { achievements } from '@/data/career';

export function AchievementList() {
  const t = useTranslations('about');

  return (
    <SplitSection title={t('achievements')}>
      <ul className="space-y-4">
        {achievements.map(({ key, place }) => (
          <li key={key} className="grid gap-x-6 sm:grid-cols-[7rem_1fr]">
            <span className="text-accent">{t('place', { place })}</span>
            <span>{t(`awards.${key}`)}</span>
          </li>
        ))}
      </ul>
    </SplitSection>
  );
}
