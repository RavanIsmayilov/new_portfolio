import { getTranslations } from 'next-intl/server';
import { Masonry } from '@/components/ui/masonry';
import { achievements } from '@/data/career';
import { readPhotos } from '@/server/photos';
import { FunItem } from './fun-item';

const otherFolder = 'other';

export async function FunContent() {
  const t = await getTranslations();
  const events = await Promise.all(
    achievements.map(async ({ key, place }) => ({
      key,
      title: t(`about.awards.${key}`),
      result: t('about.place', { place }),
      photos: await readPhotos(`fun/${key}`),
    })),
  );
  const others = await readPhotos(`fun/${otherFolder}`);

  return (
    <>
      <h1 className="sr-only">{t('fun.title')}</h1>
      <Masonry columns="three">
        {events.map(({ key, ...event }, index) => (
          <FunItem key={key} index={index} {...event} />
        ))}
        {others.map((photo, index) => (
          <FunItem
            key={photo.src}
            index={events.length + index}
            title={t('fun.title')}
            photos={[photo]}
          />
        ))}
      </Masonry>
    </>
  );
}
