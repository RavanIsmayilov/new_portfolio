import { useTranslations } from 'next-intl';
import { experience } from '@/data/career';
import { Record } from './record';
import { RecordList } from './record-list';

export function ExperienceList() {
  const t = useTranslations();

  return (
    <RecordList title={t('about.experience')}>
      {experience.map(({ key, company, period }) => (
        <Record key={key} label={period.slice(-4)} title={company}>
          <p>{t(`career.${key}.role`)}</p>
          <p className="mt-1 text-sm">{t(`career.${key}.summary`)}</p>
        </Record>
      ))}
    </RecordList>
  );
}
