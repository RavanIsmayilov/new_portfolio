import { useTranslations } from 'next-intl';
import { projects } from '@/data/projects';
import { repositoryGroups } from '@/data/repositories';
import { categories } from '@/types/category';
import type { FeaturedItem, RepositoryItem, WorkItem } from './work-item';

export function useWorkItems(): WorkItem[] {
  const t = useTranslations();

  const featured = projects.map(
    ({ slug, name, category, stack, repository, demo }): FeaturedItem => ({
      kind: 'featured',
      slug,
      name,
      category,
      categoryName: t(`work.categories.${category}`),
      description: t(`projects.${slug}.summary`),
      stack: stack.join(', '),
      repository,
      demo,
    }),
  );

  const repositories = repositoryGroups.flatMap(({ category, items }) =>
    items.map(
      ({ slug, name, stack, href }): RepositoryItem => ({
        kind: 'repository',
        slug,
        name,
        category,
        categoryName: t(`work.categories.${category}`),
        description: t(`work.repositories.${slug}`),
        stack: stack.join(', '),
        repository: href,
      }),
    ),
  );

  return [...featured, ...repositories].sort(
    (first, second) =>
      categories.indexOf(first.category) - categories.indexOf(second.category),
  );
}
