'use client';

import { clsx } from 'clsx';
import type { ReactNode } from 'react';
import { Link, usePathname } from '@/i18n/navigation';

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

function isActivePath(pathname: string, href: string) {
  if (href === '/') {
    return pathname === '/' || pathname.startsWith('/projects/');
  }

  return pathname.startsWith(href);
}

export function NavLink({ href, children }: NavLinkProps) {
  const isActive = isActivePath(usePathname(), href);

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={clsx(
        'flex min-h-11 items-center transition-colors hover:text-accent',
        isActive && 'text-accent',
      )}
    >
      {children}
    </Link>
  );
}
