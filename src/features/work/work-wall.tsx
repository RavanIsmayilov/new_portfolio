import type { WorkItem } from './work-item';
import { WorkTile } from './work-tile';

type WorkWallProps = {
  label: string;
  items: WorkItem[];
  activeSlug?: WorkItem['slug'];
  isEnabled: (item: WorkItem) => boolean;
  onSelect: (slug: WorkItem['slug']) => void;
};

export function WorkWall({
  label,
  items,
  activeSlug,
  isEnabled,
  onSelect,
}: WorkWallProps) {
  return (
    <ul
      aria-label={label}
      className="grid grid-cols-7 gap-1.5 md:grid-cols-[repeat(14,minmax(0,1fr))]"
    >
      {items.map((item, index) => (
        <WorkTile
          key={item.slug}
          item={item}
          index={index}
          isActive={item.slug === activeSlug}
          isEnabled={isEnabled(item)}
          onSelect={() => onSelect(item.slug)}
        />
      ))}
    </ul>
  );
}
