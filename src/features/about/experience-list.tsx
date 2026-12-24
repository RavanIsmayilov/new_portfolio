import { useTranslations } from 'next-intl';
import { SplitSection } from '@/components/ui/split-section';
import { experience } from '@/data/career';

export function ExperienceList() {
  const t = useTranslations();

  return (
    <SplitSection title={t('about.experience')}>
      <ul className="space-y-10">
        {experience.map(({ key, company, period }) => (
          <li key={key}>
            <h3 className="font-serif text-title">{company}</h3>
            <p className="text-muted">{t(`career.${key}.role`)}</p>
            <p className="font-mono text-label text-muted">{period}</p>
            <p className="mt-3 max-w-prose text-body">{t(`career.${key}.summary`)}</p>
          </li>
        ))}
      </ul>
    </SplitSection>
  );
}
