import type { ReactNode } from 'react';

const layouts = {
  two: '@xl:columns-2',
  three: '@md:columns-2 @2xl:columns-3',
  four: 'columns-2 @2xl:columns-4',
} as const;

type MasonryProps = {
  columns: keyof typeof layouts;
  children: ReactNode;
};

export function Masonry({ columns, children }: MasonryProps) {
  return (
    <div className="@container">
      <ul className={`gap-4 ${layouts[columns]}`}>{children}</ul>
    </div>
  );
}
