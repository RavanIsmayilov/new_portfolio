import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import { Container } from '@/components/ui/container';
import { PageIntro } from '@/components/ui/page-intro';
import { createPageMetadata } from '@/config/metadata';
import { ArchiveList } from '@/features/archive/archive-list';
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

  return <ArchiveContent />;
}

function ArchiveContent() {
  const t = useTranslations('archive');

  return (
    <Container>
      <PageIntro title={t('title')} description={t('description')} />
      <ArchiveList />
    </Container>
  );
}
