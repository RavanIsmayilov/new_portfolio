'use client';

import { motion } from 'motion/react';
import { useStep } from '@/hooks/use-step';
import { CoverCard } from './cover-card';
import { CoverFrame } from './cover-frame';
import { StatusLabel, type StatusTone } from './status-label';

const stages: { name: string; tone: StatusTone }[] = [
  { name: 'Reported', tone: 'danger' },
  { name: 'Investigating', tone: 'warning' },
  { name: 'Identified', tone: 'active' },
  { name: 'Resolved', tone: 'success' },
];

export function RealtimeOpsCover() {
  const { ref, step } = useStep(stages.length, 1800);
  const stage = stages[step];

  return (
    <CoverFrame ref={ref} className="aspect-16/10 bg-[#6d2a2b]">
      <CoverCard className="w-[66%]">
        <div className="flex justify-between">
          <span className="whitespace-nowrap text-[#7b838a]">INC-2026-000042</span>
          {stage && <StatusLabel tone={stage.tone}>{stage.name}</StatusLabel>}
        </div>
        <p className="mt-[0.3em] text-[1.5em] leading-tight">Payments are failing</p>
        <div className="mt-[1.8em] flex gap-[0.4em]">
          {stages.map(({ name }, index) => (
            <span key={name} className="h-[0.35em] flex-1 bg-[#e4e4e2]">
              <motion.span
                initial={false}
                animate={{ scaleX: index <= step ? 1 : 0 }}
                transition={{ duration: 0.5 }}
                className="block h-full origin-left bg-[#6d2a2b]"
              />
            </span>
          ))}
        </div>
      </CoverCard>
    </CoverFrame>
  );
}
