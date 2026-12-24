import { clsx } from 'clsx';
import type { ReactNode, Ref } from 'react';

type CoverFrameProps = {
  ref?: Ref<HTMLDivElement>;
  className: string;
  children: ReactNode;
};

export function CoverFrame({ ref, className, children }: CoverFrameProps) {
  return (
    <div
      ref={ref}
      aria-hidden
      className={clsx('@container relative overflow-hidden', className)}
    >
      <div className="absolute inset-0 grid select-none place-items-center text-[3.4cqi] leading-normal">
        {children}
      </div>
    </div>
  );
}
