import type { StaticImageData } from 'next/image';
import type { Category } from './category';

export type ProjectSlug =
  'orchestrix' | 'chainscope' | 'fieldsync-pro' | 'unhook' | 'realtimeops' | 'flowboard';

export type ProjectKind = 'personal' | 'hackathon';

export type ProjectPlatform = 'web' | 'mobile';

export type Project = {
  slug: ProjectSlug;
  name: string;
  category: Category;
  year: number;
  kind: ProjectKind;
  platform: ProjectPlatform;
  stack: readonly string[];
  screenshot?: StaticImageData;
  repository: string;
  demo?: string;
};
