import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { MainSidebar } from '@/components/layout/main-sidebar';
import { PageShell } from '@/components/layout/page-shell';
import { Tagline } from '@/components/layout/tagline';
import { createPageMetadata } from '@/config/metadata';
import { AboutContent } from '@/features/about/about-content';
import { AboutPhotos } from '@/features/about/about-photos';
import { resolveLocale } from '@/i18n/params';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/about'>): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'about' });

  return createPageMetadata({
    locale,
    href: '/about',
    title: t('metaTitle'),
    description: t('description'),
  });
}

export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  resolveLocale((await params).locale);

  return (
    <PageShell sidebar={<MainSidebar />} heading={<Tagline />}>
      <AboutContent />
      <AboutPhotos />
    </PageShell>
  );
}
