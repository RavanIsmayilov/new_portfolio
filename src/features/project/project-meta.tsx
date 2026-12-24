import { useTranslations } from 'next-intl';
import type { Project } from '@/types/project';

export function ProjectMeta({ project }: { project: Project }) {
  const t = useTranslations('project');
  const entries = [
    { label: t('meta.year'), value: project.year },
    { label: t('meta.kind'), value: t(`kinds.${project.kind}`) },
    { label: t('meta.platform'), value: t(`platforms.${project.platform}`) },
    { label: t('meta.stack'), value: project.stack.join(', ') },
  ];

  return (
    <dl className="grid grid-cols-2 gap-6 pt-8 pb-16 md:grid-cols-[1fr_1.4fr_1fr_2fr]">
      {entries.map(({ label, value }) => (
        <div key={label}>
          <dt className="font-mono text-label text-muted">{label}</dt>
          <dd className="mt-1">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
