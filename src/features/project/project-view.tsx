import type { ReactNode } from 'react';
import { ProjectCover } from '@/components/covers/project-cover';
import type { Project } from '@/types/project';
import { NextProject } from './next-project';
import { ProjectHeader } from './project-header';
import { ProjectMeta } from './project-meta';
import { ProjectScreenshot } from './project-screenshot';

type ProjectViewProps = {
  project: Project;
  children: ReactNode;
};

export function ProjectView({ project, children }: ProjectViewProps) {
  return (
    <div className="mx-auto max-w-[42.75rem] animate-enter">
      <ProjectCover slug={project.slug} />
      <ProjectHeader project={project} />
      <ProjectMeta project={project} />
      <article className="space-y-16">{children}</article>
      <ProjectScreenshot project={project} />
      <NextProject slug={project.slug} />
    </div>
  );
}
