import { useTranslations } from 'next-intl';
import { ExternalLink } from '@/components/ui/external-link';
import type { Project } from '@/types/project';

export function ProjectHeader({ project }: { project: Project }) {
  const t = useTranslations();

  return (
    <header className="pt-10 pb-8">
      <h1 className="text-balance font-serif text-display">
        {t(`projects.${project.slug}.summary`)}
      </h1>
      <div className="mt-5 flex flex-wrap gap-x-6">
        {project.demo && (
          <ExternalLink href={project.demo}>{t('project.demo')}</ExternalLink>
        )}
        <ExternalLink href={project.repository}>{t('project.repository')}</ExternalLink>
      </div>
    </header>
  );
}
