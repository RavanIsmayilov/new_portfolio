'use client';

import { Menu } from '@base-ui/react/menu';
import { Check, ChevronDown } from 'lucide-react';
import { Link, usePathname } from '@/i18n/navigation';
import { type Locale, routing } from '@/i18n/routing';

const languageNames: Record<Locale, string> = {
  az: 'Azərbaycanca',
  en: 'English',
  ru: 'Русский',
};

type LanguageSwitcherProps = {
  activeLocale: Locale;
  label: string;
};

export function LanguageSwitcher({ activeLocale, label }: LanguageSwitcherProps) {
  const pathname = usePathname();

  return (
    <Menu.Root modal={false}>
      <Menu.Trigger
        aria-label={`${label}: ${languageNames[activeLocale]}`}
        className="group/language flex h-11 cursor-pointer items-center gap-1 px-2 text-sm uppercase transition-colors hover:text-accent"
      >
        {activeLocale}
        <ChevronDown
          aria-hidden
          size={14}
          strokeWidth={1.5}
          className="transition-transform group-data-[popup-open]/language:rotate-180"
        />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" className="z-40">
          <Menu.Popup className="min-w-44 origin-top-right bg-field py-1 text-ink shadow-lg outline-none transition-[opacity,scale] data-[ending-style]:scale-95 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0">
            {routing.locales.map((locale) => (
              <Menu.LinkItem
                key={locale}
                closeOnClick
                render={<Link href={pathname} locale={locale} scroll={false} />}
                lang={locale}
                aria-current={locale === activeLocale ? 'true' : undefined}
                className="flex min-h-11 items-center justify-between px-4 outline-none data-[highlighted]:bg-panel data-[highlighted]:text-accent"
              >
                {languageNames[locale]}
                {locale === activeLocale && (
                  <Check aria-hidden size={15} strokeWidth={1.5} />
                )}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
