import type { ReactNode } from 'react';

type SidebarProps = {
  title: ReactNode;
  children: ReactNode;
};

export function Sidebar({ title, children }: SidebarProps) {
  return (
    <aside className="relative z-20 animate-enter px-4 pt-2 lg:fixed lg:top-0 lg:left-0 lg:z-30 lg:px-6 lg:pt-2">
      <div className="flex min-h-11 items-center text-muted">{title}</div>
      <div className="lg:absolute lg:top-59 lg:w-52">{children}</div>
    </aside>
  );
}
