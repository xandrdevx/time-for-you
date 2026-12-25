// Finds the editable values (texts and prices) inside a content object and reads/writes them in place.

export type ContentFieldKind = 'text' | 'price';
export type ContentFieldValue = string | number;

type ContentContainer = Record<string | number, unknown>;

export interface ContentField {
  // Position inside the content object, e.g. ["paragraphs", 2] -> "paragraphs.2"
  pathSegments: (string | number)[];
  kind: ContentFieldKind;
  defaultValue: ContentFieldValue;
  // The object or array that holds the value, and the key it is stored under
  container: ContentContainer;
  property: string | number;
}

const PATH_SEPARATOR = '.';
const PRICE_KEY_SUFFIX = 'InCents';

// Keys that hold structure or technical settings instead of text the site owner should edit.
const TECHNICAL_KEYS = new Set([
  'image',
  'slug',
  'detailSlug',
  'imagePath',
  'imageFileName',
  'type',
  'id',
  'autocomplete',
  'path',
  'focus',
  'folder',
  'fileNamePrefix',
  'fileExtension',
  'date',
]);

export function buildFieldPath(pathSegments: (string | number)[]): string {
  return pathSegments.join(PATH_SEPARATOR);
}

function isContainer(value: unknown): value is ContentContainer {
  return typeof value === 'object' && value !== null;
}

/**
 * Lists every editable value inside `content`: all texts, and numbers that are an amount in cents.
 * Keys in `excludedKeys` (and the technical keys above) are skipped together with everything below them.
 */
export function findContentFields(
  content: object,
  excludedKeys: ReadonlySet<string> = new Set(),
  pathSegments: (string | number)[] = [],
): ContentField[] {
  const container = content as ContentContainer;
  const properties: (string | number)[] = Array.isArray(content) ? content.map((_item, index) => index) : Object.keys(content);

  return properties.flatMap((property): ContentField[] => {
    const isSkippedKey = typeof property === 'string' && (TECHNICAL_KEYS.has(property) || excludedKeys.has(property));
    if (isSkippedKey) {
      return [];
    }

    const value = container[property];
    const fieldPathSegments = [...pathSegments, property];

    if (typeof value === 'string') {
      return [{ pathSegments: fieldPathSegments, kind: 'text', defaultValue: value, container, property }];
    }
    if (typeof value === 'number') {
      const isPrice = typeof property === 'string' && property.endsWith(PRICE_KEY_SUFFIX);
      return isPrice
        ? [{ pathSegments: fieldPathSegments, kind: 'price', defaultValue: value, container, property }]
        : [];
    }
    return isContainer(value) ? findContentFields(value, excludedKeys, fieldPathSegments) : [];
  });
}

export function readFieldValue(field: ContentField): ContentFieldValue {
  return field.container[field.property] as ContentFieldValue;
}

export function writeFieldValue(field: ContentField, value: ContentFieldValue): void {
  field.container[field.property] = value;
}
