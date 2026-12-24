import type { ReactNode } from 'react';

export function Masonry({ children }: { children: ReactNode }) {
  return (
    <div className="@container">
      <ul className="gap-4 @xl:columns-2">{children}</ul>
    </div>
  );
}
