import { useTranslations } from 'next-intl';
import { education } from '@/data/career';
import { Record } from './record';
import { RecordList } from './record-list';

export function EducationList() {
  const t = useTranslations('about');

  return (
    <RecordList title={t('education')}>
      {education.map((key) => (
        <Record
          key={key}
          label={t(`degrees.${key}.level`)}
          title={t(`degrees.${key}.field`)}
        >
          {t(`degrees.${key}.school`)}
        </Record>
      ))}
    </RecordList>
  );
}
