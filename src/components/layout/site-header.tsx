import { useLocale, useTranslations } from 'next-intl';
import { navigation } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { LanguageSwitcher } from './language-switcher';
import { NavLink } from './nav-link';
import { ThemeToggle } from './theme-toggle';

export function SiteHeader() {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <header className="sticky top-0 z-40 bg-canvas">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 px-6 sm:gap-x-8 py-2">
        <Link href="/" className="mr-auto flex min-h-11 items-center font-medium">
          {t('site.name')}
        </Link>
        <nav
          aria-label={t('common.mainNavigation')}
          className="order-last flex w-full gap-6 sm:order-none sm:w-auto"
        >
          {navigation.map(({ key, href }) => (
            <NavLink key={key} href={href}>
              {t(`navigation.${key}`)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center sm:gap-2">
          <LanguageSwitcher activeLocale={locale} label={t('common.language')} />
          <ThemeToggle label={t('common.toggleTheme')} />
        </div>
      </div>
    </header>
  );
}
