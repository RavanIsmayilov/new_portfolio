import { ArrowRight } from 'lucide-react';
import { ExternalLink } from '@/components/ui/external-link';
import { Link } from '@/i18n/navigation';
import type { WorkItem, WorkLabels } from './work-item';

type WorkLinksProps = {
  item: WorkItem;
  labels: WorkLabels;
};

export function WorkLinks({ item, labels }: WorkLinksProps) {
  return (
    <div className="mt-auto flex flex-wrap gap-x-5 pt-3">
      {item.kind === 'featured' && (
        <Link
          href={`/projects/${item.slug}`}
          className="inline-flex min-h-11 items-center gap-1 text-accent"
        >
          {labels.open}
          <ArrowRight aria-hidden size={16} strokeWidth={1.5} />
        </Link>
      )}
      {item.demo && <ExternalLink href={item.demo}>{labels.demo}</ExternalLink>}
      <ExternalLink href={item.repository}>{labels.repository}</ExternalLink>
    </div>
  );
}
