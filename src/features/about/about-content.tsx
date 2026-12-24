import { useTranslations } from 'next-intl';
import { AchievementList } from './achievement-list';
import { EducationList } from './education-list';
import { ExperienceList } from './experience-list';
import { Intro } from './intro';
import { SkillList } from './skill-list';

export function AboutContent() {
  const t = useTranslations('about');

  return (
    <div className="@container animate-enter">
      <h1 className="sr-only">{t('metaTitle')}</h1>
      <div className="grid gap-x-12 gap-y-14 @3xl:grid-cols-2">
        <div className="space-y-14">
          <Intro />
          <ExperienceList />
        </div>
        <div className="space-y-14">
          <SkillList />
          <EducationList />
          <AchievementList />
        </div>
      </div>
    </div>
  );
}
