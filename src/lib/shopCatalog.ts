import shopCatalogData from '../data/shopCatalog.json';
import type { ShopCategory, ShopProduct } from '../types/contentTypes';

export const SHOP_PATH = '/webshopje';
const SHOP_PRODUCT_SEGMENT = 'product';

// Categories and products, imported from the original shop (see `src/data/shopCatalog.json`).
// This is the seed for the D1 product table; until the backend exists the pages are built from this file.
export const SHOP_CATEGORIES = shopCatalogData as unknown as ShopCategory[];

export interface ShopProductWithCategory {
  product: ShopProduct;
  category: ShopCategory;
}

export const SHOP_PRODUCTS: ShopProductWithCategory[] = SHOP_CATEGORIES.flatMap((category) =>
  category.products.map((product) => ({ product, category })),
);

export function buildShopCategoryPath(categorySlug: string): string {
  return `${SHOP_PATH}/${categorySlug}`;
}

export function buildShopProductPath(productSlug: string): string {
  return `${SHOP_PATH}/${SHOP_PRODUCT_SEGMENT}/${productSlug}`;
}
