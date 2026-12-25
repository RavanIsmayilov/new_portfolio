import { useTranslations } from 'next-intl';
import { MasonryItem } from '@/components/ui/masonry-item';
import { PhotoFrame } from '@/components/ui/photo-frame';
import { Tile } from '@/components/ui/tile';
import type { Photo } from '@/server/photos';

type FunItemProps = {
  index: number;
  title: string;
  result?: string;
  photo?: Photo;
};

const tiles = [
  'aspect-4/5 bg-[#c9461b]',
  'aspect-4/3 bg-[#2f5148]',
  'aspect-square bg-[#4c3f7d]',
  'aspect-5/4 bg-[#31598a]',
  'aspect-4/3 bg-[#6e5d30]',
] as const;

export function FunItem({ index, title, result, photo }: FunItemProps) {
  const t = useTranslations('fun');

  return (
    <MasonryItem index={index}>
      {photo ? (
        <PhotoFrame photo={photo} alt={t('photo', { event: title })} />
      ) : (
        <Tile className={tiles[index % tiles.length] ?? tiles[0]}>{result}</Tile>
      )}
      {result && (
        <>
          <p className="pt-2.5 font-medium">{title}</p>
          <p className="text-muted">{result}</p>
        </>
      )}
    </MasonryItem>
  );
}
