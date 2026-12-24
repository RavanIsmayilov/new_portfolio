import { clsx } from 'clsx';
import { AnimatePresence, motion } from 'motion/react';

const tones = {
  idle: 'text-[#7b838a]',
  active: 'text-[#2f6fd0]',
  warning: 'text-[#b8571a]',
  success: 'text-[#2b7d55]',
  danger: 'text-[#c0362c]',
} as const;

export type StatusTone = keyof typeof tones;

type StatusLabelProps = {
  tone: StatusTone;
  children: string;
};

export function StatusLabel({ tone, children }: StatusLabelProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={children}
        initial={{ opacity: 0, filter: 'blur(4px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        exit={{ opacity: 0, filter: 'blur(4px)' }}
        transition={{ duration: 0.2 }}
        className={clsx('flex items-center gap-[0.5em] whitespace-nowrap', tones[tone])}
      >
        <span className="size-[0.5em] rounded-full bg-current" />
        {children}
      </motion.span>
    </AnimatePresence>
  );
}
