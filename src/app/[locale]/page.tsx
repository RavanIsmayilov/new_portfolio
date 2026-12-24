import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/container';
import { createPageMetadata } from '@/config/metadata';
import { Hero } from '@/features/home/hero';
import { ProjectGrid } from '@/features/home/project-grid';
import { resolveLocale } from '@/i18n/params';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]'>): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'site' });

  return {
    ...createPageMetadata({
      locale,
      href: '/',
      title: t('title'),
      description: t('description'),
    }),
    title: { absolute: t('title') },
  };
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  resolveLocale((await params).locale);

  return (
    <Container>
      <Hero />
      <ProjectGrid />
    </Container>
  );
}
