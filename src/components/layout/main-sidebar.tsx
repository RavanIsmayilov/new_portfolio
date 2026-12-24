import { useTranslations } from 'next-intl';
import { navigation } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { NavLink } from './nav-link';
import { Sidebar } from './sidebar';

export function MainSidebar() {
  const t = useTranslations();

  return (
    <Sidebar
      title={
        <Link href="/" className="transition-colors hover:text-accent">
          {t('site.name')}
        </Link>
      }
    >
      <nav
        aria-label={t('common.mainNavigation')}
        className="flex gap-6 lg:flex-col lg:gap-0"
      >
        {navigation.map(({ key, href }) => (
          <NavLink key={key} href={href}>
            {t(`navigation.${key}`)}
          </NavLink>
        ))}
      </nav>
    </Sidebar>
  );
}
