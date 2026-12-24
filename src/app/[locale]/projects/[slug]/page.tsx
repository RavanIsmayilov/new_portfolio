import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { PageShell } from '@/components/layout/page-shell';
import { createPageMetadata } from '@/config/metadata';
import { findProject, projects } from '@/data/projects';
import { loadArticle } from '@/features/project/load-article';
import { ProjectSidebar } from '@/features/project/project-sidebar';
import { ProjectView } from '@/features/project/project-view';
import { resolveLocale } from '@/i18n/params';

type Props = PageProps<'/[locale]/projects/[slug]'>;

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function resolveProject(params: Props['params']) {
  const { locale: requestedLocale, slug } = await params;
  const locale = resolveLocale(requestedLocale);
  const project = findProject(slug) ?? notFound();

  return { locale, project };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, project } = await resolveProject(params);
  const t = await getTranslations({ locale, namespace: 'projects' });

  return createPageMetadata({
    locale,
    href: `/projects/${project.slug}`,
    title: project.name,
    description: t(`${project.slug}.summary`),
  });
}

export default async function Page({ params }: Props) {
  const { locale, project } = await resolveProject(params);
  const Article = await loadArticle(project.slug, locale);

  return (
    <PageShell sidebar={<ProjectSidebar name={project.name} />}>
      <ProjectView project={project}>
        <Article />
      </ProjectView>
    </PageShell>
  );
}
