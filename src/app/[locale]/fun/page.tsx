import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { MainSidebar } from '@/components/layout/main-sidebar';
import { PageShell } from '@/components/layout/page-shell';
import { Tagline } from '@/components/layout/tagline';
import { createPageMetadata } from '@/config/metadata';
import { FunContent } from '@/features/fun/fun-content';
import { resolveLocale } from '@/i18n/params';

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/fun'>): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'fun' });

  return createPageMetadata({
    locale,
    href: '/fun',
    title: t('title'),
    description: t('description'),
  });
}

export default async function FunPage({ params }: PageProps<'/[locale]/fun'>) {
  resolveLocale((await params).locale);

  return (
    <PageShell sidebar={<MainSidebar />} heading={<Tagline />}>
      <FunContent />
    </PageShell>
  );
}
