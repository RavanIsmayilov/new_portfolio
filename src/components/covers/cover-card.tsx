import { clsx } from 'clsx';
import type { ReactNode } from 'react';

type CoverCardProps = {
  className?: string;
  children: ReactNode;
};

export function CoverCard({ className, children }: CoverCardProps) {
  return (
    <div
      className={clsx(
        'relative rounded-[1em] bg-[#fbfbfa] p-[1.3em] text-[#22292f] shadow-[0_0.6em_2em_rgb(0_0_0/0.16)]',
        className,
      )}
    >
      {children}
    </div>
  );
}
