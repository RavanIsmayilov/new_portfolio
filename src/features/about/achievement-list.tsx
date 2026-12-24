import { useTranslations } from 'next-intl';
import { achievements } from '@/data/career';
import { Record } from './record';
import { RecordList } from './record-list';

export function AchievementList() {
  const t = useTranslations('about');

  return (
    <RecordList title={t('achievements')}>
      {achievements.map(({ key, place }) => (
        <Record key={key} label={t('place', { place })} title={t(`awards.${key}`)} />
      ))}
    </RecordList>
  );
}
