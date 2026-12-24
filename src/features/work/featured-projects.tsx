import { ProjectCover } from '@/components/covers/project-cover';
import { Caption } from '@/components/ui/caption';
import { Masonry } from '@/components/ui/masonry';
import { MasonryItem } from '@/components/ui/masonry-item';
import { Link } from '@/i18n/navigation';
import type { Category } from '@/types/category';
import type { ProjectSlug } from '@/types/project';

export type FeaturedProject = {
  slug: ProjectSlug;
  name: string;
  label: string;
  category: Category;
};

export function FeaturedProjects({ projects }: { projects: FeaturedProject[] }) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <Masonry columns="two">
      {projects.map(({ slug, name, label }, index) => (
        <MasonryItem key={slug} index={index}>
          <Link href={`/projects/${slug}`} className="group block">
            <ProjectCover slug={slug} />
            <Caption title={name} detail={label} />
          </Link>
        </MasonryItem>
      ))}
    </Masonry>
  );
}
