import { ContentOverridesRepository } from '../database/contentOverridesRepository';
import { ShopProductsRepository } from '../database/shopProductsRepository';
import { SHOP_PRODUCTS } from '../shopCatalog';
import { writeFieldValue } from './contentFields';
import { EDITABLE_FIELDS } from './editableContentRegistry';

// Price and stock of every product as they are in the catalogue file, recorded before anything is applied.
const CATALOGUE_PRICINGS = new Map(
  SHOP_PRODUCTS.map(({ product }) => [
    product.slug,
    { priceInCents: product.priceInCents, stockCount: product.stockCount },
  ]),
);

/**
 * Puts the values stored in the database into the site content, so every page and component that reads
 * the content (`src/config`, `src/data`) shows what the owner saved in the backoffice. A value without a
 * stored version gets its default back. The content is the same for every visitor, so updating the shared
 * objects in place is safe. Runs before every page render (see `src/middleware.ts`).
 */
export async function applyStoredContent(database: D1Database): Promise<void> {
  const [contentOverrides, productPricings] = await Promise.all([
    new ContentOverridesRepository(database).findAll(),
    new ShopProductsRepository(database).findAll(),
  ]);

  for (const field of EDITABLE_FIELDS) {
    const storedValue = contentOverrides.get(field.contentKey);
    if (storedValue === undefined) {
      writeFieldValue(field, field.defaultValue);
    } else {
      writeFieldValue(field, field.kind === 'price' ? Number(storedValue) : storedValue);
    }
  }

  for (const { product } of SHOP_PRODUCTS) {
    const pricing = productPricings.get(product.slug) ?? CATALOGUE_PRICINGS.get(product.slug);
    if (pricing) {
      product.priceInCents = pricing.priceInCents;
      product.stockCount = pricing.stockCount;
    }
  }
}
