import { useTranslations } from 'next-intl';
import { SplitSection } from '@/components/ui/split-section';
import { skills } from '@/data/career';

export function SkillList() {
  const t = useTranslations('about');

  return (
    <SplitSection title={t('skills')}>
      <dl className="grid gap-8 sm:grid-cols-2">
        {skills.map(({ key, items }) => (
          <div key={key}>
            <dt className="font-serif text-title">{t(`skillGroups.${key}`)}</dt>
            <dd className="mt-1 text-body text-muted">{items.join(', ')}</dd>
          </div>
        ))}
      </dl>
    </SplitSection>
  );
}
