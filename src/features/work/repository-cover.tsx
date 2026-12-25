import { CoverFrame } from '@/components/covers/cover-frame';
import { categoryColors } from './category-colors';
import { workIcons } from './work-icons';
import type { RepositoryItem } from './work-item';

export function RepositoryCover({ item }: { item: RepositoryItem }) {
  const Icon = workIcons[item.slug];

  return (
    <CoverFrame className={categoryColors[item.category]}>
      <Icon
        strokeWidth={0.6}
        className="absolute top-[-30%] right-[-18%] size-[85cqi] text-white/12"
      />
      <Icon strokeWidth={1} className="relative size-[24cqi] text-white" />
    </CoverFrame>
  );
}
