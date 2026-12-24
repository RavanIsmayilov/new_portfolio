import { clsx } from 'clsx';
import type { ComponentProps } from 'react';

type IconButtonProps = ComponentProps<'button'> & {
  label: string;
};

export function IconButton({ label, className, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={clsx(
        'grid h-11 w-9 cursor-pointer place-items-center transition-colors hover:text-accent disabled:cursor-default disabled:opacity-40',
        className,
      )}
      {...props}
    />
  );
}
