import type { ComponentType } from 'react';
import type { ProjectSlug } from '@/types/project';
import { ChainScopeCover } from './chainscope-cover';
import { FieldSyncCover } from './fieldsync-cover';
import { FlowBoardCover } from './flowboard-cover';
import { OrchestrixCover } from './orchestrix-cover';
import { RealtimeOpsCover } from './realtimeops-cover';
import { UnhookCover } from './unhook-cover';

const covers: Record<ProjectSlug, ComponentType> = {
  orchestrix: OrchestrixCover,
  chainscope: ChainScopeCover,
  'fieldsync-pro': FieldSyncCover,
  unhook: UnhookCover,
  realtimeops: RealtimeOpsCover,
  flowboard: FlowBoardCover,
};

export function ProjectCover({ slug }: { slug: ProjectSlug }) {
  const Cover = covers[slug];

  return <Cover />;
}
