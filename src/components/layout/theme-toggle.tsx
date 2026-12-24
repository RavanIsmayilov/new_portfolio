'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ThemeToggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:text-accent"
    >
      <Moon aria-hidden size={18} strokeWidth={1.5} className="dark:hidden" />
      <Sun aria-hidden size={18} strokeWidth={1.5} className="hidden dark:block" />
    </button>
  );
}
