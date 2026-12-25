import type { ImageMetadata } from 'astro';

const IMAGES_FOLDER_PREFIX = '../assets/images/';

// Vite needs a literal glob pattern: every image under `src/assets/images/` can be referenced by content data.
const contentImageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/**/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

const contentImagesByPath = new Map<string, ImageMetadata>(
  Object.entries(contentImageModules).map(([modulePath, imageModule]) => [
    modulePath.slice(IMAGES_FOLDER_PREFIX.length),
    imageModule.default,
  ]),
);

/** Looks up an image by its path relative to `src/assets/images/`; undefined while the file is missing. */
export function findContentImage(imagePath: string | null | undefined): ImageMetadata | undefined {
  return imagePath ? contentImagesByPath.get(imagePath) : undefined;
}

/** Width to render an image at: never wider than the source file, so small illustrations are not upscaled. */
export function limitImageWidth(image: ImageMetadata, maximumWidth: number): number {
  return Math.min(image.width, maximumWidth);
}
