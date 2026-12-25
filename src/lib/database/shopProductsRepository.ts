export interface ShopProductPricing {
  productSlug: string;
  priceInCents: number;
  // Null when no stock count is shown for the product
  stockCount: number | null;
}

interface ShopProductRow {
  product_slug: string;
  price_in_cents: number;
  stock_count: number | null;
}

/** Reads and writes the price and stock of shop products (table `shop_products`). */
export class ShopProductsRepository {
  constructor(private readonly database: D1Database) {}

  async findAll(): Promise<Map<string, ShopProductPricing>> {
    const { results } = await this.database
      .prepare('SELECT product_slug, price_in_cents, stock_count FROM shop_products')
      .all<ShopProductRow>();
    return new Map(
      results.map((row) => [
        row.product_slug,
        { productSlug: row.product_slug, priceInCents: row.price_in_cents, stockCount: row.stock_count },
      ]),
    );
  }

  async saveAll(productPricings: ShopProductPricing[]): Promise<void> {
    const upsertStatement = this.database.prepare(
      `INSERT INTO shop_products (product_slug, price_in_cents, stock_count) VALUES (?1, ?2, ?3)
       ON CONFLICT (product_slug) DO UPDATE SET
         price_in_cents = excluded.price_in_cents, stock_count = excluded.stock_count, updated_at = CURRENT_TIMESTAMP`,
    );
    if (productPricings.length > 0) {
      await this.database.batch(
        productPricings.map((pricing) => upsertStatement.bind(pricing.productSlug, pricing.priceInCents, pricing.stockCount)),
      );
    }
  }
}
