'use client';

import { useStep } from '@/hooks/use-step';
import { CoverCard } from './cover-card';
import { CoverFrame } from './cover-frame';
import { StatusLabel, type StatusTone } from './status-label';

const tasks = ['validate-order', 'charge-card', 'book-courier', 'notify-customer'];

const labels = {
  waiting: { text: 'Waiting', tone: 'idle' },
  running: { text: 'Running', tone: 'active' },
  retrying: { text: 'Retrying', tone: 'warning' },
  done: { text: 'Done', tone: 'success' },
} satisfies Record<string, { text: string; tone: StatusTone }>;

type TaskState = keyof typeof labels;

const timeline: TaskState[][] = [
  ['running', 'waiting', 'waiting', 'waiting'],
  ['done', 'running', 'waiting', 'waiting'],
  ['done', 'done', 'running', 'waiting'],
  ['done', 'done', 'retrying', 'waiting'],
  ['done', 'done', 'done', 'running'],
  ['done', 'done', 'done', 'done'],
];

export function OrchestrixCover() {
  const { ref, step } = useStep(timeline.length, 1300);

  return (
    <CoverFrame ref={ref} className="aspect-video bg-[#4c3f7d]">
      <div className="absolute top-[-30%] left-[-10%] size-[70%] animate-drift rounded-full bg-[#e9904a] blur-[8cqi]" />
      <div className="absolute right-[-15%] bottom-[-40%] size-[80%] animate-drift rounded-full bg-[#c9576b] blur-[8cqi]" />
      <CoverCard className="w-[58%]">
        <ul className="space-y-[0.7em]">
          {tasks.map((task, index) => {
            const { text, tone } = labels[timeline[step]?.[index] ?? 'waiting'];

            return (
              <li key={task} className="flex justify-between">
                <span>{task}</span>
                <StatusLabel tone={tone}>{text}</StatusLabel>
              </li>
            );
          })}
        </ul>
      </CoverCard>
    </CoverFrame>
  );
}
