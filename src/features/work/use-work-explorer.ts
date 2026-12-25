import { useState } from 'react';
import type { CategoryFilter } from '@/types/category';
import type { WorkItem } from './work-item';

export function matchesFilter(item: WorkItem, filter: CategoryFilter) {
  return filter === 'all' || item.category === filter;
}

export function useWorkExplorer(items: WorkItem[]) {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const [activeSlug, setActiveSlug] = useState(items[0]?.slug);
  const active = items.find(({ slug }) => slug === activeSlug);

  function changeFilter(next: CategoryFilter) {
    setFilter(next);

    if (!active || !matchesFilter(active, next)) {
      setActiveSlug(items.find((item) => matchesFilter(item, next))?.slug);
    }
  }

  return { filter, active, changeFilter, select: setActiveSlug };
}
