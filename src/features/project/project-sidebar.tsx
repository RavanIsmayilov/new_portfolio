import { ArrowLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Sidebar } from '@/components/layout/sidebar';
import { projectSections } from '@/data/project-sections';
import { Link } from '@/i18n/navigation';
import { SectionNav } from './section-nav';

export function ProjectSidebar({ name }: { name: string }) {
  const t = useTranslations();
  const sections = projectSections.map((id) => ({
    id,
    title: t(`project.sections.${id}`),
  }));

  return (
    <Sidebar
      title={
        <div className="flex items-center gap-1.5">
          <Link
            href="/"
            className="flex min-h-11 items-center gap-1.5 transition-colors hover:text-accent"
          >
            <ArrowLeft aria-hidden size={14} strokeWidth={1.5} />
            {t('navigation.work')}
          </Link>
          <span className="hidden text-ink before:mr-1.5 before:text-muted before:content-['/'] lg:inline">
            {name}
          </span>
        </div>
      }
    >
      <p className="flex min-h-11 items-center lg:hidden">{name}</p>
      <SectionNav label={name} sections={sections} />
    </Sidebar>
  );
}
