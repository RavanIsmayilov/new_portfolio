'use client';

import type { ReactNode } from 'react';
import { Link, usePathname } from '@/i18n/navigation';
import { NavItem } from './nav-item';

type NavLinkProps = {
  href: string;
  children: ReactNode;
};

export function NavLink({ href, children }: NavLinkProps) {
  const isActive = usePathname() === href;

  return (
    <Link href={href} aria-current={isActive ? 'page' : undefined}>
      <NavItem isActive={isActive}>{children}</NavItem>
    </Link>
  );
}
