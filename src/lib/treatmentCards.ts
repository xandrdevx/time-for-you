import type { ImageMetadata } from 'astro';
import { CONTACT_PAGE } from '../config/siteConfig';
import { TREATMENTS } from '../config/treatmentsContent';
import type { TreatmentCard } from '../types/siteTypes';
import { buildSitePath } from './sitePaths';
import { buildTreatmentPath, hasTreatmentPage } from './treatmentPages';

// Vite needs a literal glob pattern: every image in this folder can be used as a treatment photo.
const treatmentImageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/behandelingen/*.{jpg,jpeg,png,webp}',
  { eager: true },
);

function getFileName(modulePath: string): string {
  return modulePath.split('/').pop() ?? modulePath;
}

const treatmentImagesByFileName = new Map<string, ImageMetadata>(
  Object.entries(treatmentImageModules).map(([modulePath, imageModule]) => [
    getFileName(modulePath),
    imageModule.default,
  ]),
);

/**
 * Treatments with their photo (when the file exists) and the "Lees meer" link target.
 * Built on every call, so the cards always carry the texts and prices currently stored in the backoffice.
 */
export function getTreatmentCards(): TreatmentCard[] {
  return TREATMENTS.map((treatment) => ({
    ...treatment,
    image: treatmentImagesByFileName.get(treatment.imageFileName),
    readMorePath: buildSitePath(
      treatment.detailSlug && hasTreatmentPage(treatment.detailSlug)
        ? buildTreatmentPath(treatment.detailSlug)
        : CONTACT_PAGE.path,
    ),
  }));
}
