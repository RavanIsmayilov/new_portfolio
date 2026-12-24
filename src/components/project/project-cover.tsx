import { clsx } from 'clsx';
import Image from 'next/image';
import type { Project } from '@/types/project';
import { coverTones } from './cover-tones';

type ProjectCoverProps = {
  project: Project;
  sizes: string;
  priority?: boolean;
};

export function ProjectCover({ project, sizes, priority = false }: ProjectCoverProps) {
  const { image, name, tone } = project;

  return (
    <div className={clsx('relative aspect-16/10 overflow-hidden', coverTones[tone])}>
      {image ? (
        <Image
          src={image}
          alt=""
          sizes={sizes}
          preload={priority}
          placeholder="blur"
          className="absolute top-[12%] left-[8%] w-[92%] max-w-none rounded-tl-lg"
        />
      ) : (
        <span
          aria-hidden
          className="absolute inset-0 grid place-items-center text-center text-3xl text-white md:text-4xl"
        >
          {name}
        </span>
      )}
    </div>
  );
}
