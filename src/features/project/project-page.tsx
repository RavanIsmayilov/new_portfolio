import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';
import { ProjectCover } from '@/components/project/project-cover';
import { Container } from '@/components/ui/container';
import { projectSections } from '@/data/project-sections';
import type { Project } from '@/types/project';
import { NextProject } from './next-project';
import { ProjectHeader } from './project-header';
import { ProjectMeta } from './project-meta';
import { SectionNav } from './section-nav';

type ProjectPageProps = {
  project: Project;
  children: ReactNode;
};

export function ProjectPage({ project, children }: ProjectPageProps) {
  const t = useTranslations('project');
  const sections = projectSections.map((id) => ({ id, title: t(`sections.${id}`) }));

  return (
    <Container>
      <div className="grid gap-x-12 pt-10 lg:grid-cols-[11rem_minmax(0,48rem)]">
        <aside className="hidden lg:block">
          <SectionNav label={t('contents')} sections={sections} />
        </aside>
        <div>
          <ProjectHeader project={project} />
          <ProjectCover
            project={project}
            priority
            sizes="(min-width: 64rem) 48rem, 100vw"
          />
          <ProjectMeta project={project} />
          <article className="space-y-16">{children}</article>
          <NextProject slug={project.slug} />
        </div>
      </div>
    </Container>
  );
}
