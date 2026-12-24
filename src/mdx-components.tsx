import type { MDXComponents } from 'mdx/types';
import { ArticleSection } from '@/features/project/article-section';

const components: MDXComponents = {
  Section: ArticleSection,
  p: (props) => <p className="text-body" {...props} />,
  ul: (props) => (
    <ul className="list-disc space-y-3 pl-5 marker:text-accent" {...props} />
  ),
  li: (props) => <li className="pl-1 text-body" {...props} />,
  strong: (props) => <strong className="font-medium" {...props} />,
  code: (props) => <code className="font-mono text-[0.9em]" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
