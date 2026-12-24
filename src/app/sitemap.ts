import type { MetadataRoute } from 'next';
import { localizedAlternates } from '@/config/metadata';
import { navigation, siteUrl } from '@/config/site';
import { projects } from '@/data/projects';
import { routing } from '@/i18n/routing';

const paths = [
  ...navigation.map(({ href }) => href),
  ...projects.map(({ slug }) => `/projects/${slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) => {
    const alternates = Object.entries(localizedAlternates(path)).map(([locale, url]) => [
      locale,
      `${siteUrl}${url}`,
    ]);
    const languages: Record<string, string> = Object.fromEntries(alternates);

    return routing.locales.map((locale) => ({
      url: languages[locale] ?? siteUrl,
      alternates: { languages },
    }));
  });
}
