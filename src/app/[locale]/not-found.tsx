import { useTranslations } from 'next-intl';
import { MainSidebar } from '@/components/layout/main-sidebar';
import { PageShell } from '@/components/layout/page-shell';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <PageShell sidebar={<MainSidebar />}>
      <h1 className="font-serif text-display">{t('title')}</h1>
      <p className="mt-3 text-muted">{t('description')}</p>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center text-accent">
        {t('back')}
      </Link>
    </PageShell>
  );
}
