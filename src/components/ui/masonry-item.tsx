import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type MasonryItemProps = {
  index: number;
  isCompact?: boolean;
  children: ReactNode;
};

export function MasonryItem({ index, isCompact = false, children }: MasonryItemProps) {
  return (
    <li
      className={clsx('animate-enter break-inside-avoid', isCompact ? 'pb-4' : 'pb-9')}
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {children}
    </li>
  );
}
