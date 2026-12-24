import 'server-only';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const photosRoot = path.join(process.cwd(), 'public', 'photos');
const photoPattern = /\.(jpe?g|png|webp|avif)$/i;

export type Photo = {
  src: string;
  width: number;
  height: number;
};

async function describePhoto(folder: string, file: string): Promise<Photo> {
  const { autoOrient } = await sharp(path.join(photosRoot, folder, file)).metadata();

  return {
    src: `/photos/${folder}/${encodeURIComponent(file)}`,
    width: autoOrient.width,
    height: autoOrient.height,
  };
}

export async function readPhotos(folder: string) {
  const files = await readdir(path.join(photosRoot, folder)).catch(() => []);
  const photos = files.filter((file) => photoPattern.test(file)).sort();

  return Promise.all(photos.map((file) => describePhoto(folder, file)));
}
