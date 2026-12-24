import type { ReactNode } from 'react';

type SplitSectionProps = {
  title: string;
  children: ReactNode;
};

export function SplitSection({ title, children }: SplitSectionProps) {
  return (
    <section className="grid gap-8 md:grid-cols-[1fr_2fr]">
      <h2 className="font-serif text-section">{title}</h2>
      {children}
    </section>
  );
}
