'use client';

import { useState } from 'react';
import type { CategoryFilter } from '@/types/category';
import { type FeaturedProject, FeaturedProjects } from './featured-projects';
import { type FilterOption, FilterTabs } from './filter-tabs';
import { type RepositoryGroup, RepositorySection } from './repository-section';

type WorkGalleryProps = {
  filterLabel: string;
  filters: FilterOption[];
  featured: FeaturedProject[];
  groups: RepositoryGroup[];
};

export function WorkGallery({
  filterLabel,
  filters,
  featured,
  groups,
}: WorkGalleryProps) {
  const [active, setActive] = useState<CategoryFilter>('all');
  const isVisible = (item: { category: CategoryFilter }) =>
    active === 'all' || item.category === active;

  return (
    <>
      <FilterTabs
        label={filterLabel}
        options={filters}
        active={active}
        onChange={setActive}
      />
      <div key={active} className="space-y-10 pt-6">
        <FeaturedProjects projects={featured.filter(isVisible)} />
        {groups.filter(isVisible).map((group) => (
          <RepositorySection key={group.category} group={group} />
        ))}
      </div>
    </>
  );
}
