import { Masonry } from '@/components/ui/masonry';
import { MasonryItem } from '@/components/ui/masonry-item';
import type { Category } from '@/types/category';
import { type Repository, RepositoryTile } from './repository-tile';

export type RepositoryGroup = {
  category: Category;
  title: string;
  repositories: Repository[];
};

export function RepositorySection({ group }: { group: RepositoryGroup }) {
  return (
    <section>
      <h2 className="pb-4 font-serif text-section">{group.title}</h2>
      <Masonry columns="three">
        {group.repositories.map((repository, index) => (
          <MasonryItem key={repository.slug} index={index}>
            <RepositoryTile repository={repository} index={index} />
          </MasonryItem>
        ))}
      </Masonry>
    </section>
  );
}
