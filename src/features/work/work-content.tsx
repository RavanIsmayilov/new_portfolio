import { useTranslations } from 'next-intl';
import { projects } from '@/data/projects';
import { repositoryGroups } from '@/data/repositories';
import { type CategoryFilter, categories } from '@/types/category';
import { WorkGallery } from './work-gallery';

const filterIds: CategoryFilter[] = ['all', ...categories];

export function WorkContent() {
  const t = useTranslations();
  const filters = filterIds.map((id) => ({ id, name: t(`work.categories.${id}`) }));

  const featured = projects.map(({ slug, name, category }) => ({
    slug,
    name,
    category,
    label: t(`projects.${slug}.label`),
  }));

  const groups = repositoryGroups.map(({ category, items }) => ({
    category,
    title: t(`work.categories.${category}`),
    repositories: items.map((item) => ({
      ...item,
      description: t(`work.repositories.${item.slug}`),
    })),
  }));

  return (
    <>
      <h1 className="sr-only">{t('site.title')}</h1>
      <WorkGallery
        filterLabel={t('work.filter')}
        filters={filters}
        featured={featured}
        groups={groups}
      />
    </>
  );
}
