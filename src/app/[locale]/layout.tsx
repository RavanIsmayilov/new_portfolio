import '@/styles/globals.css';
import type { Metadata, Viewport } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import { Cursor } from '@/components/cursor/cursor';
import { Backdrop } from '@/components/layout/backdrop';
import { SiteControls } from '@/components/layout/site-controls';
import { SkipLink } from '@/components/layout/skip-link';
import { AppProviders } from '@/components/providers/app-providers';
import { siteUrl } from '@/config/site';
import { ChatPanel } from '@/features/chat/chat-panel';
import { ChatProvider } from '@/features/chat/chat-provider';
import { resolveLocale } from '@/i18n/params';
import { routing } from '@/i18n/routing';
import { isChatEnabled } from '@/server/chat/model';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f7f6' },
    { media: '(prefers-color-scheme: dark)', color: '#161718' },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const locale = resolveLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: 'site' });

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('title'), template: `%s | ${t('name')}` },
    description: t('description'),
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<'/[locale]'>) {
  const locale = resolveLocale((await params).locale);
  const { chat } = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body>
        <NextIntlClientProvider messages={{ chat }}>
          <AppProviders>
            <ChatProvider>
              <SkipLink />
              <Backdrop />
              <Cursor />
              <SiteControls />
              {children}
              {isChatEnabled && <ChatPanel />}
            </ChatProvider>
          </AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
