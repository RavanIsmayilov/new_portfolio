'use client';

import { clsx } from 'clsx';
import type { MouseEvent } from 'react';
import { useCopy } from '@/hooks/use-copy';

type CopyEmailProps = {
  email: string;
  labels: { name: string; copy: string; copied: string };
};

export function CopyEmail({ email, labels }: CopyEmailProps) {
  const { isCopied, copy } = useCopy(email);
  const href = `mailto:${email}`;

  function handleClick(event: MouseEvent) {
    event.preventDefault();
    copy().catch(() => window.location.assign(href));
  }

  return (
    <a
      href={href}
      onClick={handleClick}
      data-cursor-label={isCopied ? labels.copied : labels.copy}
      className="flex min-h-11 items-center transition-colors hover:text-accent"
    >
      <span className={clsx(isCopied && 'pointer-coarse:hidden')}>{labels.name}</span>
      <span
        role="status"
        className={clsx('text-accent', isCopied ? 'pointer-fine:sr-only' : 'sr-only')}
      >
        {isCopied && labels.copied}
      </span>
    </a>
  );
}
