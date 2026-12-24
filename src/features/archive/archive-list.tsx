import { archive } from '@/data/archive';
import { ArchiveRow } from './archive-row';

export function ArchiveList() {
  return (
    <ul className="space-y-10">
      {archive.map((item) => (
        <ArchiveRow key={item.key} item={item} />
      ))}
    </ul>
  );
}
