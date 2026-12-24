import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type NavItemProps = {
  isActive: boolean;
  children: ReactNode;
};

export function NavItem({ isActive, children }: NavItemProps) {
  return (
    <span
      className={clsx(
        'relative flex min-h-11 items-center transition-colors hover:text-accent lg:min-h-0 lg:py-0.75',
        isActive
          ? 'text-accent lg:before:absolute lg:before:-left-3 lg:before:size-1 lg:before:bg-accent'
          : 'text-muted',
      )}
    >
      {children}
    </span>
  );
}
