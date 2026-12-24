import type { MDXContent } from 'mdx/types';
import type { Locale } from '@/i18n/routing';
import type { ProjectSlug } from '@/types/project';

export async function loadArticle(
  slug: ProjectSlug,
  locale: Locale,
): Promise<MDXContent> {
  const article = await import(`@/content/projects/${slug}/${locale}.mdx`);
  return article.default;
}
