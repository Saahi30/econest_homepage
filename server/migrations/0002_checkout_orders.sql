CREATE TABLE IF NOT EXISTS checkout_orders (
  reference TEXT PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  razorpay_order_id TEXT NOT NULL UNIQUE,
  razorpay_payment_id TEXT UNIQUE,
  product_id TEXT NOT NULL,
  size TEXT NOT NULL,
  color TEXT NOT NULL,
  amount INTEGER NOT NULL CHECK (amount > 0),
  shipping_address TEXT NOT NULL,
  currency TEXT NOT NULL,
  placed_at INTEGER NOT NULL,
  next_check_at INTEGER NOT NULL,
  paid_at INTEGER
);
CREATE INDEX IF NOT EXISTS checkout_orders_owner_date ON checkout_orders(user_id, placed_at);
CREATE INDEX IF NOT EXISTS checkout_orders_pending ON checkout_orders(next_check_at) WHERE paid_at IS NULL;
