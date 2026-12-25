-- Texts and prices changed in the backoffice. A row only exists for a value that differs from the
-- default in the code (`src/config`, `src/data`); deleting the row restores that default.
CREATE TABLE content_overrides (
  content_key TEXT PRIMARY KEY,
  content_value TEXT NOT NULL,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Price and stock per shop product, keyed by the product slug of the catalogue.
-- A product without a row uses the price and stock of the catalogue file.
CREATE TABLE shop_products (
  product_slug TEXT PRIMARY KEY,
  price_in_cents INTEGER NOT NULL CHECK (price_in_cents >= 0),
  stock_count INTEGER CHECK (stock_count IS NULL OR stock_count >= 0),
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
