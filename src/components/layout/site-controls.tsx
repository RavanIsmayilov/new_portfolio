import { useLocale, useTranslations } from 'next-intl';
import { ChatToggle } from '@/features/chat/chat-toggle';
import { isChatEnabled } from '@/server/chat/model';
import { LanguageSwitcher } from './language-switcher';
import { ThemeToggle } from './theme-toggle';

export function SiteControls() {
  const t = useTranslations('common');
  const locale = useLocale();

  return (
    <div className="fixed top-2 right-1 z-30 flex items-center text-muted transition-[right] duration-300 lg:right-3 lg:group-data-[chat=open]/shell:right-99">
      <LanguageSwitcher activeLocale={locale} label={t('language')} />
      <ThemeToggle label={t('toggleTheme')} />
      {isChatEnabled && <ChatToggle />}
    </div>
  );
}
