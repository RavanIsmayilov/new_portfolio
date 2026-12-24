import { useTranslations } from 'next-intl';
import { ProjectCover } from '@/components/project/project-cover';
import { Link } from '@/i18n/navigation';
import type { Project } from '@/types/project';

type ProjectCardProps = {
  project: Project;
  priority: boolean;
};

export function ProjectCard({ project, priority }: ProjectCardProps) {
  const t = useTranslations('projects');

  return (
    <article className="group relative">
      <ProjectCover
        project={project}
        priority={priority}
        sizes="(min-width: 80rem) 38rem, (min-width: 48rem) 50vw, 100vw"
      />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-title transition-colors group-hover:text-accent">
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0"
          >
            {project.name}
          </Link>
        </h3>
        <p className="shrink-0 font-mono text-label text-muted">
          {project.stack.slice(0, 2).join(', ')}
        </p>
      </div>
      <p className="mt-1 max-w-prose text-muted">{t(`${project.slug}.summary`)}</p>
    </article>
  );
}
