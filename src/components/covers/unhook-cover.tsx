'use client';

import { clsx } from 'clsx';
import { motion } from 'motion/react';
import { useStep } from '@/hooks/use-step';
import { CoverCard } from './cover-card';
import { CoverFrame } from './cover-frame';
import { StatusLabel } from './status-label';

const verdictStep = 2;

export function UnhookCover() {
  const { ref, step } = useStep(5, 1300);
  const hasVerdict = step >= verdictStep;

  return (
    <CoverFrame ref={ref} className="aspect-5/4 bg-[#27383c]">
      <div className="w-[66%] space-y-[1em]">
        <CoverCard className="rounded-bl-[0.2em] text-[1.25em]">
          Salam, bonusunuz hazırdır. Kartı təsdiqləyin:{' '}
          <span
            className={clsx(
              'whitespace-nowrap px-[0.2em] transition-colors duration-500',
              step >= 1 ? 'bg-[#f8d9d3] text-[#a92b21]' : 'text-[#2f6fd0]',
            )}
          >
            bonus-hediyye.top
          </span>
        </CoverCard>
        <motion.div
          initial={false}
          animate={{ opacity: hasVerdict ? 1 : 0, y: hasVerdict ? 0 : 12 }}
          transition={{ duration: 0.4 }}
        >
          <CoverCard className="flex justify-between">
            <span>Fake bonus link</span>
            <StatusLabel tone="danger">Scam</StatusLabel>
          </CoverCard>
        </motion.div>
      </div>
    </CoverFrame>
  );
}
