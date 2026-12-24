import type { StaticImageData } from 'next/image';

export type ProjectSlug =
  'orchestrix' | 'chainscope' | 'fieldsync-pro' | 'unhook' | 'realtimeops' | 'flowboard';

export type ProjectKind = 'personal' | 'hackathon';

export type ProjectPlatform = 'web' | 'mobile';

export type CoverTone = 'dusk' | 'slate' | 'meadow' | 'tide' | 'ember' | 'iris';

export type Project = {
  slug: ProjectSlug;
  name: string;
  year: number;
  kind: ProjectKind;
  platform: ProjectPlatform;
  stack: readonly string[];
  tone: CoverTone;
  image?: StaticImageData;
  repository: string;
  demo?: string;
};
