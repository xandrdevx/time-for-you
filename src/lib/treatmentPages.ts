import treatmentPagesData from '../data/treatmentPages.json';
import type { TreatmentPage } from '../types/contentTypes';

export const TREATMENTS_PATH = '/behandelingen';
export const TREATMENT_EXTRA_INFO_SEGMENT = 'extra-info';

// Detail pages per treatment, imported verbatim from the original site (see `src/data/treatmentPages.json`).
export const TREATMENT_PAGES = treatmentPagesData as unknown as TreatmentPage[];

export function buildTreatmentPath(treatmentSlug: string): string {
  return `${TREATMENTS_PATH}/${treatmentSlug}`;
}

export function buildTreatmentExtraInfoPath(treatmentSlug: string): string {
  return `${buildTreatmentPath(treatmentSlug)}/${TREATMENT_EXTRA_INFO_SEGMENT}`;
}

/** True when the treatment has its own detail page. */
export function hasTreatmentPage(treatmentSlug: string | undefined): boolean {
  return TREATMENT_PAGES.some((treatmentPage) => treatmentPage.slug === treatmentSlug);
}
