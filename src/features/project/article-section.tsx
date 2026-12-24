import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import type { ProjectSectionId } from '@/data/project-sections';

type ArticleSectionProps = {
  id: ProjectSectionId;
  children: ReactNode;
};

export function ArticleSection({ id, children }: ArticleSectionProps) {
  const t = useTranslations('project.sections');

  return (
    <section id={id} className="scroll-mt-28 space-y-5">
      <h2 className="font-serif text-section">{t(id)}</h2>
      {children}
    </section>
  );
}
