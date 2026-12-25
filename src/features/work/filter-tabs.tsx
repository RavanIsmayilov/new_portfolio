import { clsx } from 'clsx';
import type { CategoryFilter } from '@/types/category';

export type FilterOption = {
  id: CategoryFilter;
  name: string;
  count: number;
};

type FilterTabsProps = {
  label: string;
  options: FilterOption[];
  active: CategoryFilter;
  onChange: (filter: CategoryFilter) => void;
};

export function FilterTabs({ label, options, active, onChange }: FilterTabsProps) {
  return (
    <fieldset className="-ml-1.5 flex min-w-0 animate-enter gap-x-2 overflow-x-auto [scrollbar-width:none] lg:flex-wrap">
      <legend className="sr-only">{label}</legend>
      {options.map(({ id, name, count }) => (
        <button
          key={id}
          type="button"
          aria-pressed={id === active}
          onClick={() => onChange(id)}
          className="group flex min-h-11 shrink-0 cursor-pointer whitespace-nowrap items-center lg:min-h-0"
        >
          <span
            className={clsx(
              'px-1.5 transition-colors',
              id === active
                ? 'bg-accent text-canvas'
                : 'text-muted group-hover:text-accent',
            )}
          >
            {name} <span className="text-[0.8em] opacity-70">{count}</span>
          </span>
        </button>
      ))}
    </fieldset>
  );
}
