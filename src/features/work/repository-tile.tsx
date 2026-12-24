import { Tile } from '@/components/ui/tile';
import type { Language } from '@/types/repository';

export type Repository = {
  slug: string;
  name: string;
  description: string;
  language: Language;
  technology: string;
  href: string;
};

type RepositoryTileProps = {
  repository: Repository;
  index: number;
};

const colors: Record<Language, string> = {
  'C#': 'bg-[#5a4580]',
  'C++': 'bg-[#3c4c66]',
  Dart: 'bg-[#2c6c86]',
  Go: 'bg-[#2a6a6c]',
  Java: 'bg-[#934f33]',
  Kotlin: 'bg-[#8b4166]',
  Python: 'bg-[#3f6350]',
  SQL: 'bg-[#6e5d30]',
  TypeScript: 'bg-[#31598a]',
};

const shapes = ['aspect-4/3', 'aspect-square', 'aspect-5/4', 'aspect-3/2'] as const;

export function RepositoryTile({ repository, index }: RepositoryTileProps) {
  const { name, description, language, technology, href } = repository;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="group block">
      <Tile className={`${colors[language]} ${shapes[index % shapes.length]}`}>
        {technology}
      </Tile>
      <span className="block pt-2.5 font-medium transition-colors group-hover:text-accent">
        {name}
      </span>
      <span className="block text-muted">{description}</span>
    </a>
  );
}
