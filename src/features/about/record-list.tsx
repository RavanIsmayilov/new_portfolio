import type { ReactNode } from 'react';

type RecordListProps = {
  title: string;
  children: ReactNode;
};

export function RecordList({ title, children }: RecordListProps) {
  return (
    <section>
      <h2 className="sr-only">{title}</h2>
      <ul className="space-y-5">{children}</ul>
    </section>
  );
}
