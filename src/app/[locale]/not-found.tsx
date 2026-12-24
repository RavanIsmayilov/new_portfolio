import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/container';
import { PageIntro } from '@/components/ui/page-intro';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <Container>
      <PageIntro title={t('title')} description={t('description')} />
      <Link href="/" className="text-accent underline underline-offset-4">
        {t('back')}
      </Link>
    </Container>
  );
}
