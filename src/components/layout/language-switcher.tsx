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
    <nav aria-label={label} className="mr-1 flex">
      {routing.locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          lang={locale}
          scroll={false}
          aria-current={locale === activeLocale ? 'true' : undefined}
          className={clsx(
            'grid min-h-11 min-w-8 place-items-center text-sm uppercase transition-colors hover:text-accent',
            locale === activeLocale && 'text-ink',
          )}
        >
          {locale}
        </Link>
      ))}
    </nav>
  );
}
