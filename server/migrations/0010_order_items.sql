-- One row per line of a checkout order, so an order can hold several products and quantities.
-- checkout_orders keeps the first line's product/size/color/sku for older code paths and listings.
CREATE TABLE IF NOT EXISTS order_items (
  reference TEXT NOT NULL REFERENCES checkout_orders(reference),
  line INTEGER NOT NULL,
  product_id TEXT NOT NULL,
  sku TEXT,
  amazon_sku TEXT,
  size TEXT NOT NULL,
  color TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity BETWEEN 1 AND 20),
  unit_price_cents INTEGER NOT NULL,
  listing_name TEXT,
  listing_image TEXT,
  PRIMARY KEY (reference, line)
);
CREATE INDEX IF NOT EXISTS order_items_product ON order_items(product_id, size, color);

-- Existing orders each had exactly one unit.
INSERT OR IGNORE INTO order_items
  (reference, line, product_id, sku, amazon_sku, size, color, quantity, unit_price_cents, listing_name, listing_image)
SELECT reference, 1, product_id, sku, amazon_sku, size, color, 1, amount + COALESCE(discount_cents, 0), listing_name, listing_image
FROM checkout_orders;
