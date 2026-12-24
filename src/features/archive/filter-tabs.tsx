import { clsx } from 'clsx';
import type { ArchiveFilter } from '@/data/archive';

export type FilterOption = {
  id: ArchiveFilter;
  name: string;
};

type FilterTabsProps = {
  label: string;
  options: FilterOption[];
  active: ArchiveFilter;
  onChange: (filter: ArchiveFilter) => void;
};

export function FilterTabs({ label, options, active, onChange }: FilterTabsProps) {
  return (
    <fieldset className="-ml-1.5 flex flex-wrap gap-x-2">
      <legend className="sr-only">{label}</legend>
      {options.map(({ id, name }) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === active}
          onClick={() => onChange(id)}
          className="group flex min-h-11 cursor-pointer items-center lg:min-h-0"
        >
          <span
            className={clsx(
              'px-1.5 transition-colors',
              id === active
                ? 'bg-accent text-canvas'
                : 'text-muted group-hover:text-accent',
            )}
          >
            {name}
          </span>
        </button>
      ))}
    </fieldset>
  );
}
