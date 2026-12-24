import { useTranslations } from 'next-intl';
import { experience } from '@/data/career';

const summary = experience.slice(0, 4);

export function CareerSummary() {
  const t = useTranslations();

  return (
    <ul aria-label={t('about.experience')} className="space-y-2">
      {summary.map(({ key, company, period }) => (
        <li key={key} className="grid grid-cols-2 gap-x-4 sm:grid-cols-[11rem_1fr_1.4fr]">
          <span className="col-span-2 font-mono text-label text-muted leading-6 sm:col-span-1">
            {period}
          </span>
          <span className="font-medium">{company}</span>
          <span className="text-muted">{t(`career.${key}.role`)}</span>
        </li>
      ))}
    </ul>
  );
}
