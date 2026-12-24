'use client';

import { useState } from 'react';
import type { ArchiveFilter } from '@/data/archive';
import { type ArchiveCard, ArchiveTile } from './archive-tile';
import { type FilterOption, FilterTabs } from './filter-tabs';

type ArchiveGalleryProps = {
  label: string;
  filters: FilterOption[];
  cards: ArchiveCard[];
};

export function ArchiveGallery({ label, filters, cards }: ArchiveGalleryProps) {
  const [active, setActive] = useState<ArchiveFilter>('all');
  const visible = cards.filter(({ category }) => active === 'all' || category === active);

  return (
    <div className="@container animate-enter">
      <FilterTabs label={label} options={filters} active={active} onChange={setActive} />
      <ul className="gap-4 pt-6 @md:columns-2 @2xl:columns-3">
        {visible.map((card) => (
          <ArchiveTile key={card.name} card={card} />
        ))}
      </ul>
    </div>
  );
}
