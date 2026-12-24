import Image from 'next/image';
import { useTranslations } from 'next-intl';
import type { Project } from '@/types/project';

export function ProjectScreenshot({ project }: { project: Project }) {
  const t = useTranslations('project');

  if (!project.screenshot) {
    return null;
  }

  return (
    <Image
      src={project.screenshot}
      alt={t('screenshot', { name: project.name })}
      placeholder="blur"
      sizes="(min-width: 64rem) 43rem, 100vw"
      className="mt-16 h-auto w-full"
    />
  );
}
