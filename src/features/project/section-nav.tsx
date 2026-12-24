'use client';

import { clsx } from 'clsx';
import type { ProjectSectionId } from '@/data/project-sections';
import { useActiveSection } from '@/hooks/use-active-section';

type SectionNavProps = {
  label: string;
  sections: { id: ProjectSectionId; title: string }[];
};

export function SectionNav({ label, sections }: SectionNavProps) {
  const activeId = useActiveSection(sections.map(({ id }) => id));

  return (
    <nav aria-label={label} className="sticky top-28">
      <ul>
        {sections.map(({ id, title }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={id === activeId ? 'location' : undefined}
              className={clsx(
                'block py-1.5 transition-colors hover:text-accent',
                id === activeId ? 'text-ink' : 'text-muted',
              )}
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
