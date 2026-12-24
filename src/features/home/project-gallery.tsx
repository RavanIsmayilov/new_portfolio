import { useTranslations } from 'next-intl';
import { ProjectCover } from '@/components/covers/project-cover';
import { Caption } from '@/components/ui/caption';
import { Masonry } from '@/components/ui/masonry';
import { MasonryItem } from '@/components/ui/masonry-item';
import { projects } from '@/data/projects';
import { Link } from '@/i18n/navigation';

export function ProjectGallery() {
  const t = useTranslations('projects');

  return (
    <Masonry>
      {projects.map(({ slug, name }, index) => (
        <MasonryItem key={slug} index={index}>
          <Link href={`/projects/${slug}`} className="group block">
            <ProjectCover slug={slug} />
            <Caption title={name} detail={t(`${slug}.label`)} />
          </Link>
        </MasonryItem>
      ))}
    </Masonry>
  );
}
