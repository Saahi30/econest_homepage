CREATE TABLE amazon_catalog (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  products TEXT NOT NULL DEFAULT '[]',
  synced_at INTEGER NOT NULL DEFAULT 0,
  lease_until INTEGER NOT NULL DEFAULT 0
);
INSERT INTO amazon_catalog (id) VALUES (1);

ALTER TABLE checkout_orders ADD COLUMN amazon_sku TEXT;
ALTER TABLE checkout_orders ADD COLUMN listing_name TEXT;
ALTER TABLE checkout_orders ADD COLUMN listing_image TEXT;
CREATE INDEX checkout_orders_amazon_stock ON checkout_orders (amazon_sku, mcf_submitted_at)
  WHERE amazon_sku IS NOT NULL AND paid_at IS NOT NULL;
