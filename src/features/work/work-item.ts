import type { RepositorySlug } from '@/data/repositories';
import type { Category } from '@/types/category';
import type { ProjectSlug } from '@/types/project';

type WorkItemDetails = {
  name: string;
  category: Category;
  categoryName: string;
  description: string;
  stack: string;
  repository: string;
  demo?: string;
};

export type FeaturedItem = WorkItemDetails & { kind: 'featured'; slug: ProjectSlug };

export type RepositoryItem = WorkItemDetails & {
  kind: 'repository';
  slug: RepositorySlug;
};

export type WorkItem = FeaturedItem | RepositoryItem;

export type WorkLabels = {
  filter: string;
  list: string;
  open: string;
  demo: string;
  repository: string;
};
