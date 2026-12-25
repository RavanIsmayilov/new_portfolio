'use client';

import { categories } from '@/types/category';
import { FilterTabs } from './filter-tabs';
import { matchesFilter, useWorkExplorer } from './use-work-explorer';
import type { WorkItem, WorkLabels } from './work-item';
import { WorkStage } from './work-stage';
import { WorkWall } from './work-wall';

type WorkExplorerProps = {
  items: WorkItem[];
  allLabel: string;
  labels: WorkLabels;
};

export function WorkExplorer({ items, allLabel, labels }: WorkExplorerProps) {
  const { filter, active, changeFilter, select } = useWorkExplorer(items);
  const options = [
    { id: 'all' as const, name: allLabel, count: items.length },
    ...categories.map((category) => {
      const matches = items.filter((item) => item.category === category);

      return {
        id: category,
        name: matches[0]?.categoryName ?? category,
        count: matches.length,
      };
    }),
  ];

  return (
    <div className="flex flex-col gap-5">
      <FilterTabs
        label={labels.filter}
        options={options}
        active={filter}
        onChange={changeFilter}
      />
      {active && <WorkStage item={active} labels={labels} />}
      <WorkWall
        label={labels.list}
        items={items}
        activeSlug={active?.slug}
        isEnabled={(item) => matchesFilter(item, filter)}
        onSelect={select}
      />
    </div>
  );
}
