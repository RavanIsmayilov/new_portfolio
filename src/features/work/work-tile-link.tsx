import type { ComponentProps } from 'react';
import { Link } from '@/i18n/navigation';
import type { WorkItem } from './work-item';

type WorkTileLinkProps = Omit<ComponentProps<'a'>, 'href' | 'ref'> & {
  item: WorkItem;
};

export function WorkTileLink({ item, children, ...props }: WorkTileLinkProps) {
  if (item.kind === 'featured') {
    return (
      <Link href={`/projects/${item.slug}`} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={item.repository} target="_blank" rel="noreferrer" {...props}>
      {children}
    </a>
  );
}
