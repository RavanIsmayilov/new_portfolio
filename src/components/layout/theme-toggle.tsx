'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { IconButton } from '@/components/ui/icon-button';

export function ThemeToggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <IconButton
      label={label}
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <Moon aria-hidden size={17} strokeWidth={1.5} className="dark:hidden" />
      <Sun aria-hidden size={17} strokeWidth={1.5} className="hidden dark:block" />
    </IconButton>
  );
}
