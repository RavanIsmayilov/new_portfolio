import { useTranslations } from 'next-intl';
import { findNextProject } from '@/data/projects';
import { Link } from '@/i18n/navigation';
import type { ProjectSlug } from '@/types/project';

export function NextProject({ slug }: { slug: ProjectSlug }) {
  const t = useTranslations('project');
  const next = findNextProject(slug);

  if (!next) {
    return null;
  }

  return (
    <Link href={`/projects/${next.slug}`} className="group mt-24 block">
      <span className="text-muted">{t('next')}</span>
      <span className="mt-1 block font-serif text-section transition-colors group-hover:text-accent">
        {next.name}
      </span>
    </Link>
  );
}
