import { useTranslations } from 'next-intl';
import { ExternalLink } from '@/components/ui/external-link';
import type { Project } from '@/types/project';

export function ProjectHeader({ project }: { project: Project }) {
  const t = useTranslations();

  return (
    <header className="pb-8">
      <h1 className="font-serif text-display">{project.name}</h1>
      <p className="mt-4 text-body text-muted">{t(`projects.${project.slug}.summary`)}</p>
      <div className="mt-4 flex flex-wrap gap-x-6">
        {project.demo && (
          <ExternalLink href={project.demo}>{t('project.demo')}</ExternalLink>
        )}
        <ExternalLink href={project.repository}>{t('project.repository')}</ExternalLink>
      </div>
    </header>
  );
}
