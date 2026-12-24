'use client';

import { clsx } from 'clsx';
import { Link, usePathname } from '@/i18n/navigation';
import { type Locale, routing } from '@/i18n/routing';

type LanguageSwitcherProps = {
  activeLocale: Locale;
  label: string;
};

export function LanguageSwitcher({ activeLocale, label }: LanguageSwitcherProps) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="flex font-mono text-label">
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          lang={locale}
          scroll={false}
          aria-current={locale === activeLocale ? 'true' : undefined}
          className={clsx(
            'grid min-h-11 min-w-9 place-items-center uppercase transition-colors hover:text-accent',
            locale === activeLocale ? 'text-ink' : 'text-muted',
          )}
        >
          {locale}
        </Link>
      ))}
    </nav>
  );
}
