import { useTranslations } from 'next-intl';

export function Tagline() {
  const t = useTranslations('site');

  return (
    <p className="fixed top-2 left-64 z-30 hidden min-h-11 items-center text-muted lg:flex">
      {t('tagline')}
    </p>
  );
}
