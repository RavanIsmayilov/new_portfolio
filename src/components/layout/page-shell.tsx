import type { ReactNode } from 'react';
import { SiteFooter } from './site-footer';

type PageShellProps = {
  sidebar: ReactNode;
  heading?: ReactNode;
  children: ReactNode;
};

export function PageShell({ sidebar, heading, children }: PageShellProps) {
  return (
    <>
      {sidebar}
      {heading}
      <div className="flex min-h-dvh flex-col px-4 pt-6 transition-[padding] duration-300 lg:pt-60 lg:pr-6 lg:pl-64 lg:group-data-[chat=open]/shell:pr-102">
        <main id="content" className="w-full max-w-[57.25rem] grow">
          {children}
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
