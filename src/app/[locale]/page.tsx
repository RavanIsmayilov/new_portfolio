import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { MainSidebar } from '@/components/layout/main-sidebar';
import { PageShell } from '@/components/layout/page-shell';
import { Tagline } from '@/components/layout/tagline';
import { createPageMetadata } from '@/config/metadata';
import { ProjectGallery } from '@/features/home/project-gallery';
import { resolveLocale } from '@/i18n/params';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]'>): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'site' });
  const title = t('title');

  return {
    ...createPageMetadata({ locale, href: '/', title, description: t('description') }),
    title: { absolute: title },
  };
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'site' });

  return (
    <PageShell sidebar={<MainSidebar />} heading={<Tagline />}>
      <h1 className="sr-only">{t('title')}</h1>
      <ProjectGallery />
    </PageShell>
  );
}
