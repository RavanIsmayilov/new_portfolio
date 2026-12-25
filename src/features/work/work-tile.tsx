import { clsx } from 'clsx';
import { categoryColors } from './category-colors';
import { useTileSelection } from './use-tile-selection';
import { workIcons } from './work-icons';
import type { WorkItem } from './work-item';
import { WorkTileLink } from './work-tile-link';

type WorkTileProps = {
  item: WorkItem;
  index: number;
  isActive: boolean;
  isEnabled: boolean;
  onSelect: () => void;
};

export function WorkTile({ item, index, isActive, isEnabled, onSelect }: WorkTileProps) {
  const Icon = workIcons[item.slug];
  const selection = useTileSelection(onSelect);

  return (
    <li
      inert={!isEnabled}
      className={clsx('transition-opacity duration-300', !isEnabled && 'opacity-15')}
    >
      <WorkTileLink
        item={item}
        {...selection}
        data-cursor-label={item.name}
        style={{ animationDelay: `${index * 12}ms` }}
        className={clsx(
          'grid aspect-square animate-enter place-items-center text-white transition-[filter] hover:brightness-115',
          categoryColors[item.category],
          isActive && 'outline-2 outline-offset-2 outline-accent',
        )}
      >
        <Icon aria-hidden strokeWidth={1.5} className="size-[42%]" />
        <span className="sr-only">
          {item.name}. {item.description}
        </span>
      </WorkTileLink>
    </li>
  );
}
