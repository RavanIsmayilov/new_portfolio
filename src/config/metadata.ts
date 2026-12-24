import type { Metadata } from 'next';
import { getPathname } from '@/i18n/navigation';
import { type Locale, routing } from '@/i18n/routing';

export function localizedAlternates(href: string) {
  return Object.fromEntries(
    routing.locales.map((locale) => [locale, getPathname({ locale, href })]),
  );
}

type PageMetadata = {
  locale: Locale;
  href: string;
  title: string;
  description: string;
};

export function createPageMetadata(page: PageMetadata): Metadata {
  const url = getPathname({ locale: page.locale, href: page.href });

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: url,
      languages: localizedAlternates(page.href),
    },
    openGraph: {
      type: 'website',
      locale: page.locale,
      url,
      title: page.title,
      description: page.description,
    },
  };
}
