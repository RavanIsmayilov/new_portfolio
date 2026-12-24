import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type TileProps = {
  className: string;
  children: ReactNode;
};

export function Tile({ className, children }: TileProps) {
  return (
    <span
      aria-hidden
      className={clsx(
        'grid place-items-center px-4 text-center text-2xl text-white transition-[filter] group-hover:brightness-110',
        className,
      )}
    >
      {children}
    </span>
  );
}
