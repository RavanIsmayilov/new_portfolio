import type { ReactNode } from 'react';

type RecordProps = {
  label: string;
  title: string;
  children?: ReactNode;
};

export function Record({ label, title, children }: RecordProps) {
  return (
    <li className="grid grid-cols-[6.5rem_1fr] gap-x-3">
      <span className="text-muted">{label}</span>
      <div>
        <p className="font-medium">{title}</p>
        <div className="text-muted">{children}</div>
      </div>
    </li>
  );
}
