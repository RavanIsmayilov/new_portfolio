import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/ui/reveal';
import { projects } from '@/data/projects';
import { ProjectCard } from './project-card';

export function ProjectGrid() {
  const t = useTranslations('home');

  return (
    <section>
      <h2 className="sr-only">{t('projects')}</h2>
      <div className="grid gap-x-5 gap-y-12 md:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} priority={index < 2} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
