import Image from 'next/image';
import type { Photo } from '@/server/photos';

type PhotoFrameProps = {
  photo: Photo;
  alt: string;
};

export function PhotoFrame({ photo, alt }: PhotoFrameProps) {
  return (
    <Image
      {...photo}
      alt={alt}
      sizes="(min-width: 64rem) 19rem, (min-width: 32rem) 50vw, 100vw"
      className="h-auto w-full"
    />
  );
}
