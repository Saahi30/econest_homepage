-- Amazon Multi-Channel Fulfillment: queue state for sending paid orders to Amazon.
-- mcf_status: '' (never queued), pending, submitted, shipped, failed, cancelled.
-- mcf_mode: 'sandbox' or 'live', so a sandbox submission is never mistaken for a real shipment.
ALTER TABLE checkout_orders ADD COLUMN mcf_status TEXT NOT NULL DEFAULT '';
ALTER TABLE checkout_orders ADD COLUMN mcf_mode TEXT NOT NULL DEFAULT '';
ALTER TABLE checkout_orders ADD COLUMN mcf_attempts INTEGER NOT NULL DEFAULT 0;
ALTER TABLE checkout_orders ADD COLUMN mcf_next_at INTEGER NOT NULL DEFAULT 0;
ALTER TABLE checkout_orders ADD COLUMN mcf_error TEXT NOT NULL DEFAULT '';
ALTER TABLE checkout_orders ADD COLUMN mcf_submitted_at INTEGER;
-- Optional: set only when the Amazon seller SKU differs from the storefront SKU.
ALTER TABLE variants ADD COLUMN amazon_sku TEXT;
-- Plain (not partial) index: SQLite won't use a partial one for `mcf_status='pending'`, which meant a full scan every cron tick.
CREATE INDEX IF NOT EXISTS checkout_orders_mcf ON checkout_orders(mcf_status, mcf_next_at);
