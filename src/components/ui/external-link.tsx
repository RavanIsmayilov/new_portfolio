import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

type ExternalLinkProps = {
  href: string;
  children: ReactNode;
};

export function ExternalLink({ href, children }: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center gap-1 transition-colors hover:text-accent"
    >
      {children}
      <ArrowUpRight aria-hidden size={16} strokeWidth={1.5} />
    </a>
  );
}
