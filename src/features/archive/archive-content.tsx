import { useTranslations } from 'next-intl';
import { archive, archiveFilters } from '@/data/archive';
import { ArchiveGallery } from './archive-gallery';

export function ArchiveContent() {
  const t = useTranslations('archive');
  const filters = archiveFilters.map((id) => ({ id, name: t(`categories.${id}`) }));
  const cards = archive.map(({ key, ...item }) => ({
    ...item,
    description: t(`items.${key}`),
  }));

  return (
    <>
      <h1 className="sr-only">{t('title')}</h1>
      <ArchiveGallery label={t('filter')} filters={filters} cards={cards} />
    </>
  );
}
