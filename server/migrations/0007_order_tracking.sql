-- Customer-facing order tracking: delivery estimate, carrier, a milestone timeline and an email outbox.
ALTER TABLE checkout_orders ADD COLUMN estimated_delivery TEXT NOT NULL DEFAULT '';
ALTER TABLE checkout_orders ADD COLUMN carrier TEXT NOT NULL DEFAULT '';

-- One row per milestone (paid, processing, shipped, delivered, cancelled, refunded).
CREATE TABLE IF NOT EXISTS order_events (
  reference TEXT NOT NULL REFERENCES checkout_orders(reference),
  kind TEXT NOT NULL,
  at INTEGER NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (reference, kind)
);

-- Outbox: at most one email of each kind per order, retried by the cron until Resend accepts it.
CREATE TABLE IF NOT EXISTS order_emails (
  reference TEXT NOT NULL REFERENCES checkout_orders(reference),
  kind TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  sent_at INTEGER,
  attempts INTEGER NOT NULL DEFAULT 0,
  next_at INTEGER NOT NULL DEFAULT 0,
  error TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (reference, kind)
);
CREATE INDEX IF NOT EXISTS order_emails_due ON order_emails(next_at) WHERE sent_at IS NULL;
