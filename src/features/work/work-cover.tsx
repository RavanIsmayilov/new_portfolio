import { ProjectCover } from '@/components/covers/project-cover';
import { RepositoryCover } from './repository-cover';
import type { WorkItem } from './work-item';

export function WorkCover({ item }: { item: WorkItem }) {
  return (
    <div className="aspect-16/10 *:aspect-auto *:size-full md:aspect-auto md:h-[clamp(17rem,100dvh-33rem,22rem)]">
      {item.kind === 'featured' ? (
        <ProjectCover slug={item.slug} />
      ) : (
        <RepositoryCover item={item} />
      )}
    </div>
  );
}
