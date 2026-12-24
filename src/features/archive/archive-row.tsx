import { useTranslations } from 'next-intl';
import { ExternalLink } from '@/components/ui/external-link';
import type { ArchiveItem } from '@/data/archive';

export function ArchiveRow({ item }: { item: ArchiveItem }) {
  const t = useTranslations('archive.items');

  return (
    <li className="grid gap-x-8 gap-y-1 md:grid-cols-[1fr_1.6fr_5rem] md:items-baseline">
      <h2 className="font-serif text-title">
        <ExternalLink href={item.href}>{item.name}</ExternalLink>
      </h2>
      <p className="max-w-prose text-muted">{t(item.key)}</p>
      <p className="font-mono text-label text-muted">{item.technology}</p>
    </li>
  );
}
