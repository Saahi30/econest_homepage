-- Admin portal: admin flag on accounts, plus fulfilment tracking on direct orders.
ALTER TABLE users ADD COLUMN is_admin INTEGER NOT NULL DEFAULT 0;
ALTER TABLE checkout_orders ADD COLUMN sku TEXT;
ALTER TABLE checkout_orders ADD COLUMN fulfillment TEXT NOT NULL DEFAULT 'new';
ALTER TABLE checkout_orders ADD COLUMN tracking TEXT NOT NULL DEFAULT '';
ALTER TABLE checkout_orders ADD COLUMN admin_note TEXT NOT NULL DEFAULT '';
