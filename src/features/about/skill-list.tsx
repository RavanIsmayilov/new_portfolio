import { useTranslations } from 'next-intl';
import { skills } from '@/data/career';
import { Record } from './record';
import { RecordList } from './record-list';

export function SkillList() {
  const t = useTranslations('about');

  return (
    <RecordList title={t('skills')}>
      {skills.map(({ key, items }) => (
        <Record key={key} label={t(`skillGroups.${key}`)} title={items.join(', ')} />
      ))}
    </RecordList>
  );
}
