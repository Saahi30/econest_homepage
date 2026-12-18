-- Customer profile details, structured address book, and coupon codes.
ALTER TABLE users ADD COLUMN phone TEXT NOT NULL DEFAULT '';
ALTER TABLE addresses ADD COLUMN recipient TEXT NOT NULL DEFAULT '';
ALTER TABLE addresses ADD COLUMN phone TEXT NOT NULL DEFAULT '';
ALTER TABLE addresses ADD COLUMN line1 TEXT NOT NULL DEFAULT '';
ALTER TABLE addresses ADD COLUMN city TEXT NOT NULL DEFAULT '';
ALTER TABLE addresses ADD COLUMN region TEXT NOT NULL DEFAULT '';
ALTER TABLE addresses ADD COLUMN postal_code TEXT NOT NULL DEFAULT '';
ALTER TABLE addresses ADD COLUMN country TEXT NOT NULL DEFAULT '';
ALTER TABLE addresses ADD COLUMN is_default INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS coupons(
  code TEXT PRIMARY KEY,
  description TEXT NOT NULL DEFAULT '',
  kind TEXT NOT NULL CHECK (kind IN ('percent','fixed')),
  value INTEGER NOT NULL CHECK (value > 0),
  min_subtotal_cents INTEGER NOT NULL DEFAULT 0,
  max_uses INTEGER CHECK (max_uses IS NULL OR max_uses > 0),
  one_per_customer INTEGER NOT NULL DEFAULT 0,
  starts_at INTEGER,
  expires_at INTEGER,
  active INTEGER NOT NULL DEFAULT 1,
  public INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER NOT NULL DEFAULT 0
);
ALTER TABLE checkout_orders ADD COLUMN coupon_code TEXT;
ALTER TABLE checkout_orders ADD COLUMN discount_cents INTEGER NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS checkout_orders_coupon ON checkout_orders(coupon_code) WHERE coupon_code IS NOT NULL;
