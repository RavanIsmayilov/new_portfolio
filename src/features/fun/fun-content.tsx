import { getTranslations } from 'next-intl/server';
import { Masonry } from '@/components/ui/masonry';
import { achievements } from '@/data/career';
import { readPhotos } from '@/server/photos';
import { FunItem } from './fun-item';

const otherFolder = 'other';

export async function FunContent() {
  const t = await getTranslations();
  const events = await Promise.all(
    achievements.map(async ({ key, place }) => {
      const photos = await readPhotos(`fun/${key}`);
      const event = {
        title: t(`about.awards.${key}`),
        result: t('about.place', { place }),
      };

      return photos.length > 0 ? photos.map((photo) => ({ ...event, photo })) : [event];
    }),
  );
  const others = await readPhotos(`fun/${otherFolder}`);
  const items = [
    ...events.flat(),
    ...others.map((photo) => ({ title: t('fun.title'), photo })),
  ];

  return (
    <>
      <h1 className="sr-only">{t('fun.title')}</h1>
      <Masonry columns="three">
        {items.map((item, index) => (
          <FunItem
            key={'photo' in item ? item.photo.src : item.title}
            index={index}
            {...item}
          />
        ))}
      </Masonry>
    </>
  );
}
