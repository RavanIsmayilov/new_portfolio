import { getTranslations } from 'next-intl/server';
import { Masonry } from '@/components/ui/masonry';
import { MasonryItem } from '@/components/ui/masonry-item';
import { PhotoFrame } from '@/components/ui/photo-frame';
import { readPhotos } from '@/server/photos';

export async function AboutPhotos() {
  const t = await getTranslations('about');
  const photos = await readPhotos('about');

  if (photos.length === 0) {
    return null;
  }

  return (
    <div className="pt-20">
      <Masonry columns="four">
        {photos.map((photo, index) => (
          <MasonryItem key={photo.src} index={index} isCompact>
            <PhotoFrame photo={photo} alt={t('photo')} />
          </MasonryItem>
        ))}
      </Masonry>
    </div>
  );
}
