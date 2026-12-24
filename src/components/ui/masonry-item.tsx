import type { ReactNode } from 'react';

type MasonryItemProps = {
  index: number;
  children: ReactNode;
};

export function MasonryItem({ index, children }: MasonryItemProps) {
  return (
    <li
      className="animate-enter break-inside-avoid pb-9"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      {children}
    </li>
  );
}
