# Pro Tools Kit local backend

Use Node 24 and PowerShell in the Desktop project. Only the local configuration runs the API. The existing production wrangler.jsonc still serves the static SPA. Do not deploy the local configuration. Use fictional samples only. No secrets, Cloudflare login, custom domain, payment account or mail account are needed.

## Start locally

Run npm ci only on a fresh checkout without installed dependencies. Keep package-lock.json. These commands use the project's Wrangler 4.177 and loopback only.

```powershell
Set-Location -LiteralPath 'C:\Users\babun\OneDrive\Desktop\organic-digital-product-course'
$env:WRANGLER_SEND_METRICS='false'
$w='.\node_modules\.bin\wrangler.cmd'
npm.cmd run build
npm.cmd run build -- --mode checkout-local --outDir .tmp-checkout
& $w d1 migrations apply DB --local --config wrangler.local.jsonc
& $w dev --local --config wrangler.local.jsonc --ip 127.0.0.1 --port 8787
```

Open http://127.0.0.1:8787/ or http://127.0.0.1:8787/checkout. Leave the terminal running. Stop it with Ctrl+C. Rebuild the frontend after UI edits. Wrangler reloads Worker changes. For frontend-only editing run `npm.cmd run dev -- --host 127.0.0.1` on http://127.0.0.1:8443/ if Vite is not already running. Use 8787 for the API and its cookies. Never mix hostnames or ports in checkout requests.

## Test in a second terminal

Open PowerShell in the same project. Use only synthetic input. On port 8787 open /checkout, keep Test Guest and guest1@example.invalid, leave phone blank, then choose Review order and Create local test order. The Worker receives only the guest number and checkout ID at order creation. Refresh to recover the pending reference or retry a failed request in the same tab. Payment and downloads stay unavailable. Use one tab per browser profile.

Rebuild .tmp-checkout with the checkout-local command after UI edits. The standard build and normal Vite preview stay in review mode. With both builds available and Wrangler running, run `node tests/checkout-local.mjs` with Chrome and playwright-core available (use NODE_PATH for an external installation). Each successful run creates two synthetic unpaid orders in local D1.

```powershell
$env:WRANGLER_SEND_METRICS='false'
$w='.\node_modules\.bin\wrangler.cmd'
$site='http://127.0.0.1:8787'
Invoke-RestMethod "$site/api/health"
(Invoke-RestMethod "$site/api/products").products
$items='{"lines":[{"id":"PTK-001","quantity":1},{"id":"PTK-002","quantity":1}]}'
Invoke-RestMethod "$site/api/checkout/quote" -Method Post -Headers @{Origin=$site} -ContentType application/json -Body $items
node --test tests/checkout.test.mjs tests/backend.test.mjs
node tests/worker-smoke.mjs
.\node_modules\.bin\tsc.cmd --noEmit
.\node_modules\.bin\tsc.cmd -p worker
git diff --check
```

Expect 49600 paise. The test suite uses ephemeral Wrangler bindings with remote bindings disabled. It seeds fictional paid orders, coupons and a tiny dummy object only there. The smoke script targets 127.0.0.1:8787 and leaves one synthetic unpaid order per run. It never prints the session cookie.

### Inspect local records

```powershell
& $w d1 migrations list DB --local --config wrangler.local.jsonc
& $w d1 execute DB --local --config wrangler.local.jsonc --command "SELECT order_number,total,payment_status,fulfilment_status FROM orders ORDER BY created_at DESC LIMIT 10"
& $w d1 execute DB --local --config wrangler.local.jsonc --command "SELECT product_id,quantity,line_total FROM order_items LIMIT 20"
& $w d1 execute DB --local --config wrangler.local.jsonc --command "SELECT * FROM sales_report; SELECT * FROM activity_report; PRAGMA foreign_key_check;"
```

To start with empty synthetic records, stop Wrangler. Archive the generated local state outside the repository and reapply the migrations. This resets **all** default local Wrangler bindings in this project, including emulated R2. Only do this if the folder contains disposable test data. Keep the archive private. Do not delete migration files or edit applied migrations. Add a new numbered migration for later schema changes.

```powershell
$project='C:\Users\babun\OneDrive\Desktop\organic-digital-product-course'
if ((Get-Location).Path -ne $project) { throw 'Wrong project' }
$state=(Resolve-Path -LiteralPath '.wrangler\state').Path
if ($state -ne "$project\.wrangler\state" -or (Get-Item -LiteralPath $state).LinkType -or (Get-Item -LiteralPath '.wrangler').LinkType) { throw 'Check state path' }
$archive="C:\ProToolsKit-Backups\Synthetic-$(Get-Date -Format yyyyMMdd-HHmmss)"
if (Test-Path -LiteralPath $archive) { throw 'Archive already exists' }
Move-Item -LiteralPath $state -Destination $archive
& $w d1 migrations apply DB --local --config wrangler.local.jsonc
```

## Code and data map

- worker/index.ts routes API requests. common.ts defines bindings, safe responses and ownership helpers. pricing.ts validates line items and discounts. orders.ts creates sessions and pending orders. delivery.ts handles private storage and disabled provider interfaces. worker/tsconfig.json uses the Worker types bundled with the installed tools.
- migrations/0001 creates the schema. 0002 adds indexes, guards, history and atomic snapshots. 0003 seeds products only. 0004 defines private reporting, entitlement and reminder queries.
- products stores authoritative paise prices and quantity rules. product_files maps many private file versions to a product. No files are seeded. Keep object keys out of public assets, API responses, source maps and logs. Keep src/data/products.ts in sync using the parity test. PTK-003 must stay disabled pending verified sourcing and redistribution rights.
- customers identifies guests. checkout_sessions owns checkout_items and expires after 24 hours. orders has at most one record per checkout and immutable-by-design order_items snapshots. order_history records status changes. Payment and fulfilment are separate. Times are UTC Unix seconds. Update updated_at on future writes.
- coupons optionally targets products through coupon_products. coupon_redemptions reserves one use at order creation. The trigger rechecks active dates, amount and limits inside the write. Pending orders consume reservations. Define a release policy before activating promotions. No coupons are seeded.
- payments, refunds and webhook_events hold provider IDs and safe status information. One verified capture per order contributes to confirmed_sales. sales_report uses Indian dates, a rolling seven-day period, month to date and an integer average in paise. Net collected subtracts confirmed refunds. Expenses are excluded. product_sales groups main and add-on amounts before refunds. activity_report and email_report show operational counts. No reporting routes exist.
- download_access ties the purchased item to a specific file. download_logs stores outcomes. Email delivery uses email_logs with deduplication keys. customer_consents stores separate wording versions and withdrawals. recovery_reminders uses unique steps, due times and expiry. due_reminders requires current consent, an abandoned session and no paid or pending order. No scheduling is active. Apply retention windows server-side and check consent and payment again before dispatch.

## API contract

GET /api/health and GET /api/products are public. POST requests use application/json, exact same Origin and at most 8192 bytes. Money is always integer INR paise. Only IDs and whole quantities are accepted for pricing.

- POST /api/checkout/quote and POST /api/checkout take the lines example above and an optional coupon string. POST /api/validate-coupon requires that string. The final customer quota is enforced when reserving the order.
- Checkout creates a new current session and returns checkoutId plus a summary. Keep its HttpOnly Secure SameSite=Strict cookie in the same browser. A new checkout replaces the current cookie. POST /api/create-order takes checkoutId and optionally a synthetic guest number from 1 to 100. Reuse the same checkoutId on retry. Changed prices require a fresh quote and checkout. No browser-supplied payment status or contact details are accepted.
- GET /api/order-status?orderId=... requires the owning session. POST /api/request-download requires the same session, orderId, fileId and an Authorization bearer capability issued privately after confirmed payment. It streams a file or denies access. Tokens expire after 900 seconds by default. Reissue rotates the hash. Never place tokens in query strings. Recovery after session expiry needs a new verified ownership flow.
- POST /api/create-payment, /api/verify-payment, /api/razorpay-webhook and /api/resend-download all return 503. Unknown API paths return JSON 404.

## Future production work only

1. Keep the local config separate. After approval, provision D1 protoolskit-db and a private R2 bucket protoolskit-products. Add the real DB identifier, PRODUCTS binding, API-first routing and Worker entry to a reviewed staging configuration. Keep R2 public access off. Back up D1 and review migrations before applying anywhere remote.
2. Replace synthetic guest numbers with validated guest input and verified ownership recovery. Extend the local quote and availability flow to production after server-side guest support is ready. Review consent wording, policy pages, session expiry, retention, real rate limits, log redaction and fraud controls. Never store secrets in VITE variables. Use Worker secrets only.
3. Implement Razorpay order creation with server-side idempotency. Verify signed webhook bytes separately from browser CSRF checks. Match owner, provider IDs, INR amount and captured status independently. Deduplicate events, bound cumulative refunds, reconcile retries and update payment, history and fulfilment atomically before issuing any grant. Revoke refunded access. Never grant access from a redirect.
4. Add authorised files only to private R2. Configure a verified Brevo sender and private mail queue. Deduplicate delivery, rotate short-lived links through a private channel, retry safely and keep payment final even if mail fails. Test these flows in staging before a separate deployment decision.
