import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { MainSidebar } from '@/components/layout/main-sidebar';
import { PageShell } from '@/components/layout/page-shell';
import { Tagline } from '@/components/layout/tagline';
import { createPageMetadata } from '@/config/metadata';
import { ArchiveContent } from '@/features/archive/archive-content';
import { resolveLocale } from '@/i18n/params';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/archive'>): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'archive' });

  return createPageMetadata({
    locale,
    href: '/archive',
    title: t('title'),
    description: t('description'),
  });
}

export default async function ArchivePage({ params }: PageProps<'/[locale]/archive'>) {
  resolveLocale((await params).locale);

  return (
    <PageShell sidebar={<MainSidebar />} heading={<Tagline />}>
      <ArchiveContent />
    </PageShell>
  );
}
