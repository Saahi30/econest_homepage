# Customer account service

The storefront and account API share one origin. Use Node 22.13 or later with built-in SQLite support. Run `npm run dev` for local development. For deployment, run `npm run build` followed by `npm start` behind an HTTPS reverse proxy. Preserve the incoming Host header. Production session cookies require HTTPS.

Set `PORT` for the HTTP listener and `ECONEST_DB` to a file on a persistent private volume outside the public web directory. The default database is `.private/accounts.sqlite`. The service creates its schema on first use. Back up this file using a SQLite-compatible backup process.

Each customer owns their addresses and direct order records. Amazon purchase history remains available on Amazon.

## Razorpay test checkout

Put `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `VITE_RAZORPAY_KEY_ID` in the root `.env`. Use the same Razorpay test key ID in both key ID variables. Vite exposes the prefixed key ID to Checkout. The backend reads the secret from its environment. The Node server loads the root `.env` when started from the repository root.

Run `npm run dev`, open `/product/sheet-set`, and click **Test checkout · ₹1**. Choose a Razorpay Test Mode payment method, such as netbanking, and select success on the mock bank page. The product page should display **Test payment verified**. Repeat and close the modal to test cancellation, or select failure on the mock bank page to test a failed payment.

`POST /api/create-order` accepts JSON with an integer `amount` of at least 100 paise, `currency`, and `receipt`. Send the returned `X-Checkout-Order-Token` header and the three Razorpay callback fields as JSON to `POST /api/verify-payment`. The token identifies the order created by this backend. The ₹1 checkout is a test payment and does not create a sale, record a customer order, or confirm capture.

## Cloudflare Workers

The Cloudflare deploy serves the built storefront from Workers Static Assets. The account API uses the `ACCOUNTS` D1 binding and its SQL migrations in `server/migrations`.

From the repository root, run `npm run build`, `npx wrangler d1 migrations apply ACCOUNTS --remote`, then `npx wrangler deploy`. For a local Cloudflare preview, apply the migration with `--local` and run `npx wrangler dev`. Use the same Worker and D1 binding when attaching a custom domain.

Set `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` as Worker secrets. Build the storefront with the same public ID as `VITE_RAZORPAY_KEY_ID`. `RAZORPAY_LIVE_CHECKOUT=true` enables checkout when the server keys are live. Set it to `false` to pause new orders while keeping payment confirmation and reconciliation available for existing orders.

Live checkout charges the selected SKU’s USD price from the `variants` table, which the admin portal edits. Inactive or sold-out SKUs cannot be bought. Shipping is free to the United States, United Kingdom and Canada. Customers can check out as guests. Orders placed while signed in also appear in the customer’s account.

Apply the D1 migration before deploying. The Worker saves shipping details to `checkout_orders` before opening Razorpay, verifies that the signed payment matches the order and records the order as paid after capture. The scheduled Worker reconciles pending payments if the browser closes. Fulfillment staff can use the private Cloudflare D1 dashboard to review `checkout_orders` rows with `paid_at` populated. The shipping address is stored as JSON in `shipping_address`. Use the same order reference as the Razorpay receipt when looking up a payment.

## Admin portal

Open `/admin` on the storefront origin. It manages parent products, child SKUs (size, colour, price, stock, live/hidden), colours, photos, orders, and shows customers. The storefront reads the catalogue from `GET /api/catalog`; `src/data/index.ts` is only an offline fallback with no prices.

**Admin login.** The store owner's email and password come from server config, so there is no sign-up step:

- Local: add `ADMIN_EMAIL` and `ADMIN_PASSWORD` (10+ characters) to the root `.env`, then restart `npm run dev`.
- Cloudflare: `npx wrangler secret put ADMIN_EMAIL` and `npx wrangler secret put ADMIN_PASSWORD`. For `wrangler dev`, put them in `.dev.vars`.

Sign in at `/admin` with those values. The server creates or refreshes the admin account on login, so changing the secret changes the password. That email can't be registered as a customer. If you later change `ADMIN_EMAIL`, revoke the old one: `UPDATE users SET is_admin=0 WHERE email='old@example.com'`. To promote an existing customer instead, use `npm run make-admin -- someone@example.com` locally, or `UPDATE users SET is_admin=1 WHERE email=...` through `wrangler d1 execute ACCOUNTS --remote --command`.

Admin APIs live under `/api/admin/*`. They require a signed-in admin session, JSON bodies and a same-origin request. Customer accounts get 403.

**Photos.** Uploads (JPEG, PNG, WebP up to 5 MB) are stored in the R2 bucket bound as `MEDIA` on Cloudflare, or in `.private/media` next to the SQLite file locally, and served from `/api/media/<key>`. Create the bucket once with `npx wrangler r2 bucket create econest-living-media`. Without it, uploads return a clear error and admins can still paste `https://` image addresses.

**Deploying.** Apply migrations `0003` to `0005` (catalogue, admin, profiles and coupons) (`npx wrangler d1 migrations apply ACCOUNTS --remote`) before deploying the new Worker, because login now reads `users.is_admin`. The Node server applies pending migrations itself and records them in `_migrations`.

**Orders.** The Orders page lists direct Razorpay checkout orders with shipping details, a fulfilment status (new, processing, shipped, delivered, cancelled, refunded), tracking number and internal note. Refunds are still issued in the Razorpay dashboard; mark the order Refunded so revenue excludes it. Tracked stock is deducted once when an order is confirmed paid.

## Customer accounts and coupons

Customers register with name, email, password and an optional phone number. Their account holds a profile (name, phone), an address book (recipient, phone, street, city, region, postal code, country, one default) and order history with status, totals, coupon and tracking. Checkout fills in the default saved address for signed-in shoppers.

Coupons are created in the admin under **Coupons**: percent or fixed amount, minimum order, total uses, one use per customer, start and end dates, and whether they show in customers’ accounts. Shoppers enter a code at checkout. The server recomputes the discount when it creates the Razorpay order (`server/coupons.mjs`), so the charged amount can never come from the browser. An unpaid order holds a coupon use for 30 minutes. Cancelled and refunded orders release it.

## Postal-code autofill

Typing a US ZIP or Canadian postal code in checkout or the address book fills in the city and state or province. The browser calls `GET /api/postal-lookup`, and the server forwards only the postal code to the free zippopotam.us service, rate-limits it and caches results (`server/postal.mjs`). US fills city and state. Canada fills the province only, because the free data names a neighbourhood rather than a city. The UK is not filled because no free source provides the Royal Mail postal town. Anything the shopper has typed in city or state is never overwritten, and a failed lookup just leaves the fields as they are. To get street-level suggestions later, swap the lookup in `server/postal.mjs` for a paid address provider.

## Amazon MCF (Multi-Channel Fulfillment)

Paid direct orders are sent to Amazon FBA for fulfilment through the Selling Partner API (`server/mcf.mjs`).

1. When an order is confirmed paid, `recordPaid` sets `mcf_status='pending'` (once only, behind the same guard as stock deduction).
2. The `*/5` cron submits pending orders with `createFulfillmentOrder`. The order reference is the `sellerFulfillmentOrderId`, so a retry cannot create a duplicate. Transient errors retry with backoff for up to 6 tries; permanent errors stop as **Amazon failed** with the reason shown on the order.
3. In live mode the cron polls Amazon every 30 minutes, moves the order to Processing, then Shipped, and copies the tracking number. Delivered is still set by hand.
4. Cancelling or refunding an order in the admin cancels it at Amazon if it has not shipped.

The admin Orders page shows each order's Amazon status with a **Send / Retry** button. Orders paid before MCF was configured are not backfilled; use the button.

Config: `SP_API_CLIENT_ID`, `SP_API_CLIENT_SECRET`, `SP_API_REFRESH_TOKEN` (secrets: `wrangler secret put`, or `.env` / `.dev.vars` locally). `SP_API_SANDBOX` defaults to sandbox and only `false` goes live, `SP_API_MARKETPLACE_ID` defaults to US, `SP_API_REGION` is `na`/`eu`/`fe`, `MCF_SHIPPING_SPEED` is `Standard`/`Expedited`/`Priority`, `MCF_ENABLED=false` switches it off. Sandbox submissions are marked and never ship or change order status. If an Amazon seller SKU differs from the storefront SKU, set `variants.amazon_sku`.

The cron only runs on Cloudflare. On the Node server, use the admin button.

## Order confirmation, tracking and emails

After a successful payment the shopper lands on `/order/<reference>`: an "Order placed successfully" screen with the estimated delivery date (payment date plus 7 business days, weekends skipped, fixed at payment time in `checkout_orders.estimated_delivery`), a progress timeline, tracking and the receipt. The same page is the tracking page. Guests reach it through a signed link (`?t=`, an HMAC of the reference with `RAZORPAY_KEY_SECRET`, so nothing new to configure). `/track` accepts an order number plus checkout email, which is rate limited, and signed-in customers open their own orders from their account. All failures return the same message so order numbers can't be probed. The page refreshes itself and updates when the tab regains focus.

Emails go out through Resend (`server/email.mjs`) for: order confirmed, shipped (with carrier and tracking link), delivered, cancelled and refunded. Each is queued in `order_emails`, sent immediately, and retried by the cron for up to 3 days if Resend rejects it. A given email kind is sent once per order, even if the status is changed back and forth. Admin changes in Orders and Amazon MCF progress both trigger them. Timeline entries live in `order_events`.

Config: `RESEND_API_KEY` (secret), `ORDER_EMAIL_FROM` (must be on a domain verified in Resend), `SUPPORT_EMAIL` (reply-to), `SITE_URL` (links and images in emails). With no `RESEND_API_KEY` nothing is queued. Delivered is set by an admin; Amazon's MCF API does not report delivery.

## Live Amazon status, welcome offer and generated codes

**Amazon status.** The 30-minute cron keeps checking Amazon for every submitted order so that shipped/processing emails go out on their own. In addition, when a customer opens their order page the server asks Amazon right then (`refreshFromAmazon`), so the page is current without waiting for the cron. That check only happens after the visitor is authorised, is skipped in sandbox, and is limited to one Amazon call per order per minute (`mcf_checked_at`). If Amazon is down the page still loads from stored data. The page itself no longer polls; it refreshes when opened, when the tab regains focus, or on the **Refresh status** button.

**Welcome offer.** Every new account (not the admin) gets a personal code `WELCOME11-XXXXXX`: 11% off, one use, no minimum, no expiry (`coupons.user_id` ties it to the account). It only works while signed in to that account, shows in the account's **Coupons** tab and flips to "Used" once redeemed (a cancelled or refunded order frees it again). The welcome email is queued for 2 minutes after sign-up and sent by the next cron run, so it arrives 2 to 7 minutes after sign-up. If `RESEND_API_KEY` is not set the code is still issued but no email is sent. The admin Coupons page lists only shared codes and shows issued/redeemed/discount totals for welcome offers.

**Generate code.** In the admin Coupons form, **Generate** fills the code field with a random one such as `ECO-K7QP2M`. Anything already typed becomes the prefix (`DIWALI` → `DIWALI-K7QP2M`).

## Amazon storefront catalog

The storefront reads the US Amazon listings and FBA inventory using the existing SP-API credentials plus `SP_API_SELLER_ID`. The Cloudflare schedule refreshes both datasets every five minutes. Apply D1 migration `0009_amazon_catalog.sql` before deploying. Configure `SP_API_SELLER_ID` on the Worker alongside the other SP-API bindings.

Run `node server/sync-amazon-catalog.mjs` with the root `.env` for a local sync. The admin **Products & SKUs** page also has **Sync from Amazon** and shows each parent, its child SKUs and the last FBA quantities. A failed sync leaves the last complete catalog available for browsing. Store checkout for these SKUs requires a snapshot less than 30 minutes old, fulfillable US stock and live MCF and Razorpay settings. The product page links to the selected Amazon child ASIN.
