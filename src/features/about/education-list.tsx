import { useTranslations } from 'next-intl';
import { SplitSection } from '@/components/ui/split-section';
import { education } from '@/data/career';

export function EducationList() {
  const t = useTranslations('about');

  return (
    <SplitSection title={t('education')}>
      <ul className="space-y-8">
        {education.map((key) => (
          <li key={key}>
            <h3 className="font-serif text-title">{t(`degrees.${key}.field`)}</h3>
            <p className="text-muted">{t(`degrees.${key}.level`)}</p>
            <p className="text-muted">{t(`degrees.${key}.school`)}</p>
          </li>
        ))}
      </ul>
    </SplitSection>
  );
}
