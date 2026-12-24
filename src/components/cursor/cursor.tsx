'use client';

import { motion } from 'motion/react';
import { useCursor } from './use-cursor';

export function Cursor() {
  const { x, y, isVisible, isPressed } = useCursor();

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      initial={false}
      animate={{ opacity: isVisible ? 1 : 0, scale: isPressed ? 0.7 : 1 }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed -top-1.75 -left-1.75 z-60 size-3.5 bg-accent"
    />
  );
}
