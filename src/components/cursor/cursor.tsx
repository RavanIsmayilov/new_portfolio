'use client';

import { clsx } from 'clsx';
import { motion } from 'motion/react';
import { useCursor } from './use-cursor';
import { useCursorLabel } from './use-cursor-label';

export function Cursor() {
  const { x, y, isVisible, isPressed } = useCursor();
  const { label, isNearEdge } = useCursorLabel();

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      initial={false}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed -top-1.75 -left-1.75 z-60"
    >
      <motion.div
        initial={false}
        animate={{ scale: isPressed ? 0.7 : 1 }}
        transition={{ duration: 0.15 }}
        className="size-3.5 bg-accent"
      />
      {label && (
        <span
          className={clsx(
            'absolute top-4 whitespace-nowrap bg-accent px-1.5 py-0.5 text-canvas text-sm',
            isNearEdge ? 'right-4' : 'left-4',
          )}
        >
          {label}
        </span>
      )}
    </motion.div>
  );
}
