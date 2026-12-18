-- Personal coupons (the welcome offer is one per account), a delayed account-email outbox, and on-demand Amazon checks.
ALTER TABLE coupons ADD COLUMN user_id INTEGER REFERENCES users(id);
CREATE INDEX IF NOT EXISTS coupons_user ON coupons(user_id) WHERE user_id IS NOT NULL;

-- Emails to a customer account rather than an order. send_at delays the welcome email by a couple of minutes.
CREATE TABLE IF NOT EXISTS account_emails (
  user_id INTEGER NOT NULL REFERENCES users(id),
  kind TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  send_at INTEGER NOT NULL,
  sent_at INTEGER,
  attempts INTEGER NOT NULL DEFAULT 0,
  error TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (user_id, kind)
);
CREATE INDEX IF NOT EXISTS account_emails_due ON account_emails(send_at) WHERE sent_at IS NULL;

-- When Amazon was last asked about an order, so opening the order page can't hammer the API.
ALTER TABLE checkout_orders ADD COLUMN mcf_checked_at INTEGER NOT NULL DEFAULT 0;
