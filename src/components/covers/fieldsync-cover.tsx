'use client';

import { useStep } from '@/hooks/use-step';
import { CoverCard } from './cover-card';
import { CoverFrame } from './cover-frame';
import { StatusLabel } from './status-label';

const changes = ['Checklist', 'Photos', 'Signature'];
const stepCount = changes.length + 3;

function connectionStatus(synced: number, isOnline: boolean) {
  if (synced === changes.length) {
    return { text: 'Synced', tone: 'success' } as const;
  }

  return isOnline
    ? ({ text: 'Syncing', tone: 'active' } as const)
    : ({ text: 'Offline', tone: 'warning' } as const);
}

export function FieldSyncCover() {
  const { ref, step } = useStep(stepCount, 1100);
  const synced = Math.min(Math.max(step - 1, 0), changes.length);
  const status = connectionStatus(synced, step > 0);

  return (
    <CoverFrame ref={ref} className="aspect-5/4 bg-[#c9d3bd]">
      <CoverCard className="w-[52%] rounded-[1.6em]">
        <div className="flex justify-between">
          <span className="text-[#7b838a]">Work order</span>
          <StatusLabel tone={status.tone}>{status.text}</StatusLabel>
        </div>
        <p className="mt-[0.3em] text-[1.5em] leading-tight">Pump inspection</p>
        <ul className="mt-[1.6em] space-y-[0.7em]">
          {changes.map((change, index) => (
            <li key={change} className="flex justify-between">
              <span>{change}</span>
              <StatusLabel tone={index < synced ? 'success' : 'idle'}>
                {index < synced ? 'Sent' : 'On device'}
              </StatusLabel>
            </li>
          ))}
        </ul>
      </CoverCard>
    </CoverFrame>
  );
}
