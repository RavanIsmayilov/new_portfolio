'use client';

import { NavItem } from '@/components/layout/nav-item';
import type { ProjectSectionId } from '@/data/project-sections';
import { useActiveSection } from '@/hooks/use-active-section';

type SectionNavProps = {
  label: string;
  sections: { id: ProjectSectionId; title: string }[];
};

export function SectionNav({ label, sections }: SectionNavProps) {
  const activeId = useActiveSection(sections.map(({ id }) => id));

  return (
    <nav aria-label={label} className="hidden flex-col lg:flex">
      {sections.map(({ id, title }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === activeId ? 'location' : undefined}
        >
          <NavItem isActive={id === activeId}>{title}</NavItem>
        </a>
      ))}
    </nav>
  );
}
