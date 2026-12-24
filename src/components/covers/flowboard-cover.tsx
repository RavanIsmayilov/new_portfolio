'use client';

import { motion } from 'motion/react';
import { useStep } from '@/hooks/use-step';
import { CoverFrame } from './cover-frame';

const columns = [
  { name: 'To do', cards: 2 },
  { name: 'In progress', cards: 1 },
  { name: 'Done', cards: 1 },
];

const cardStyle = 'rounded-[0.5em] p-[0.8em] shadow-[0_0.2em_0.6em_rgb(0_0_0/0.1)]';

export function FlowBoardCover() {
  const { ref, step } = useStep(columns.length, 1600);

  return (
    <CoverFrame ref={ref} className="aspect-16/10 bg-[#cbc6e2]">
      <div className="grid h-[62%] w-[80%] grid-cols-3 gap-[0.9em] text-[#2e2a4a]">
        {columns.map(({ name, cards }, index) => (
          <div
            key={name}
            className="space-y-[0.7em] rounded-[0.8em] bg-white/45 p-[0.8em]"
          >
            <p>{name}</p>
            {index === step && (
              <motion.p
                layoutId="flowboard-card"
                transition={{ type: 'spring', stiffness: 170, damping: 22 }}
                className={`relative z-10 bg-[#5b4fa3] text-white ${cardStyle}`}
              >
                Login page
              </motion.p>
            )}
            {Array.from({ length: cards }, (_, card) => `${name}-${card}`).map((key) => (
              <motion.div key={key} layout="position" className={`bg-white ${cardStyle}`}>
                <span className="block h-[0.5em] w-3/4 rounded-full bg-[#d9d6ea]" />
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </CoverFrame>
  );
}
