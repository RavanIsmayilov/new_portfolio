import { clsx } from 'clsx';
import type { ArchiveCategory } from '@/data/archive';

export type ArchiveCard = {
  name: string;
  description: string;
  technology: string;
  category: ArchiveCategory;
  href: string;
};

const tileStyles: Record<ArchiveCategory, string> = {
  backend: 'aspect-4/5 bg-[#33506b]',
  infrastructure: 'aspect-4/3 bg-[#2f5148]',
  mobile: 'aspect-square bg-[#a0573a]',
};

export function ArchiveTile({ card }: { card: ArchiveCard }) {
  const { name, description, technology, category, href } = card;

  return (
    <li className="break-inside-avoid pb-7">
      <a href={href} target="_blank" rel="noreferrer" className="group block">
        <span
          aria-hidden
          className={clsx(
            'grid place-items-center text-3xl text-white transition-[filter] group-hover:brightness-110',
            tileStyles[category],
          )}
        >
          {technology}
        </span>
        <span className="block pt-2.5 font-medium transition-colors group-hover:text-accent">
          {name}
        </span>
        <span className="block text-muted">{description}</span>
      </a>
    </li>
  );
}
