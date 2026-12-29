-- All money is INR paise. Times are UTC Unix seconds.
CREATE TABLE products (
 id INTEGER PRIMARY KEY, product_id TEXT NOT NULL UNIQUE, name TEXT NOT NULL, description TEXT NOT NULL,
 category TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('main','addon')),
 price INTEGER NOT NULL CHECK(price BETWEEN 1 AND 100000000), reference_price INTEGER CHECK(reference_price>=price),
 currency TEXT NOT NULL DEFAULT 'INR' CHECK(currency='INR'), image TEXT NOT NULL,
 active INTEGER NOT NULL CHECK(active IN (0,1)), purchasable INTEGER NOT NULL CHECK(purchasable IN (0,1)),
 display_order INTEGER NOT NULL, min_qty INTEGER NOT NULL DEFAULT 1 CHECK(min_qty>=1),
 max_qty INTEGER NOT NULL DEFAULT 1 CHECK(max_qty BETWEEN min_qty AND 100), created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch())
) STRICT;
CREATE TABLE product_files (
 id TEXT PRIMARY KEY, product_id TEXT NOT NULL REFERENCES products(product_id), display_name TEXT NOT NULL,
 object_key TEXT UNIQUE NOT NULL, file_type TEXT NOT NULL, language TEXT, size_bytes INTEGER CHECK(size_bytes>=0),
 version TEXT NOT NULL, display_order INTEGER NOT NULL, active INTEGER NOT NULL DEFAULT 0 CHECK(active IN(0,1)),
 created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch()), UNIQUE(product_id,id)
) STRICT;
CREATE TABLE customers (
 id TEXT PRIMARY KEY, full_name TEXT NOT NULL, email TEXT NOT NULL,
 normalized_email TEXT NOT NULL UNIQUE CHECK(normalized_email=lower(trim(email))),
 mobile TEXT, calling_code TEXT, created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch())
) STRICT;
CREATE TABLE coupons (
 id TEXT PRIMARY KEY, code TEXT UNIQUE NOT NULL COLLATE NOCASE, fixed INTEGER CHECK(fixed>0),
 basis_points INTEGER CHECK(basis_points BETWEEN 1 AND 10000), max_discount INTEGER CHECK(max_discount>0),
 min_order INTEGER NOT NULL DEFAULT 0 CHECK(min_order>=0), usage_limit INTEGER CHECK(usage_limit>0),
 customer_limit INTEGER CHECK(customer_limit>0), starts INTEGER NOT NULL, expires INTEGER NOT NULL CHECK(expires>starts),
 active INTEGER NOT NULL DEFAULT 0 CHECK(active IN(0,1)), created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch()),
 CHECK((fixed IS NULL)<>(basis_points IS NULL))
) STRICT;
CREATE TABLE coupon_products (
 coupon_id TEXT REFERENCES coupons(id), product_id TEXT REFERENCES products(product_id), PRIMARY KEY(coupon_id,product_id)
) STRICT;
CREATE TABLE checkout_sessions (
 id TEXT PRIMARY KEY, owner_hash TEXT NOT NULL UNIQUE, customer_id TEXT REFERENCES customers(id),
 coupon_id TEXT REFERENCES coupons(id), subtotal INTEGER NOT NULL CHECK(subtotal BETWEEN 1 AND 1000000000),
 discount INTEGER NOT NULL DEFAULT 0 CHECK(discount BETWEEN 0 AND subtotal),
 total INTEGER NOT NULL CHECK(total=subtotal-discount), currency TEXT NOT NULL DEFAULT 'INR' CHECK(currency='INR'),
 status TEXT NOT NULL DEFAULT 'checkout_started' CHECK(status IN('active','checkout_started','payment_pending','abandoned','converted','expired')),
 last_activity INTEGER NOT NULL DEFAULT(unixepoch()), expires INTEGER NOT NULL CHECK(expires>created_at),
 converted_order TEXT UNIQUE REFERENCES orders(id), source TEXT, medium TEXT, campaign TEXT, recovered_at INTEGER, created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch())
) STRICT;
CREATE TABLE checkout_items (
 checkout_id TEXT REFERENCES checkout_sessions(id), product_id TEXT NOT NULL REFERENCES products(product_id), product_name TEXT NOT NULL,
 unit_price INTEGER NOT NULL CHECK(unit_price BETWEEN 1 AND 100000000), quantity INTEGER NOT NULL CHECK(quantity BETWEEN 1 AND 100),
 discount INTEGER NOT NULL DEFAULT 0 CHECK(discount BETWEEN 0 AND unit_price*quantity),
 line_total INTEGER NOT NULL CHECK(line_total=unit_price*quantity-discount), PRIMARY KEY(checkout_id,product_id)
) STRICT;
CREATE TABLE orders (
 id TEXT PRIMARY KEY, order_number TEXT UNIQUE NOT NULL, customer_id TEXT NOT NULL REFERENCES customers(id),
 checkout_id TEXT NOT NULL UNIQUE REFERENCES checkout_sessions(id), email_snapshot TEXT NOT NULL,
 subtotal INTEGER NOT NULL CHECK(subtotal BETWEEN 1 AND 1000000000),
 discount INTEGER NOT NULL DEFAULT 0 CHECK(discount BETWEEN 0 AND subtotal),
 total INTEGER NOT NULL CHECK(total=subtotal-discount), currency TEXT NOT NULL DEFAULT 'INR' CHECK(currency='INR'), payment_status TEXT NOT NULL DEFAULT 'pending' CHECK(payment_status IN('pending','failed','cancelled','paid','partially_refunded','refunded')),
 fulfilment_status TEXT NOT NULL DEFAULT 'pending' CHECK(fulfilment_status IN('pending','fulfilled','failed','revoked')),
 status TEXT NOT NULL DEFAULT 'created' CHECK(status IN('created','pending','paid','cancelled','refunded','failed')),
 paid_at INTEGER, fulfilled_at INTEGER, created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch()), UNIQUE(id,customer_id)
) STRICT;
CREATE TABLE order_items (
 order_id TEXT REFERENCES orders(id), product_id TEXT NOT NULL REFERENCES products(product_id), product_name TEXT NOT NULL,
 unit_price INTEGER NOT NULL CHECK(unit_price BETWEEN 1 AND 100000000), quantity INTEGER NOT NULL CHECK(quantity BETWEEN 1 AND 100),
 discount INTEGER NOT NULL DEFAULT 0 CHECK(discount BETWEEN 0 AND unit_price*quantity),
 line_total INTEGER NOT NULL CHECK(line_total=unit_price*quantity-discount), PRIMARY KEY(order_id,product_id)
) STRICT;
CREATE TABLE order_history (
 id INTEGER PRIMARY KEY, order_id TEXT NOT NULL REFERENCES orders(id), status TEXT NOT NULL,
 payment_status TEXT NOT NULL, fulfilment_status TEXT NOT NULL, created_at INTEGER NOT NULL DEFAULT(unixepoch())
) STRICT;
CREATE TABLE coupon_redemptions (
 order_id TEXT PRIMARY KEY, customer_id TEXT NOT NULL, coupon_id TEXT NOT NULL REFERENCES coupons(id),
 amount INTEGER NOT NULL CHECK(amount>0), created_at INTEGER NOT NULL DEFAULT(unixepoch()),
 FOREIGN KEY(order_id,customer_id) REFERENCES orders(id,customer_id)
) STRICT;
CREATE TABLE payments (
 id TEXT PRIMARY KEY, order_id TEXT NOT NULL REFERENCES orders(id), provider TEXT NOT NULL,
 provider_order_id TEXT NOT NULL, provider_payment_id TEXT, amount INTEGER NOT NULL CHECK(amount>=0),
 currency TEXT NOT NULL CHECK(currency='INR'),
 status TEXT NOT NULL CHECK(status IN('created','pending','authorised','captured','failed','cancelled','refunded','partially_refunded')),
 verified INTEGER NOT NULL DEFAULT 0 CHECK(verified IN(0,1)), failure_code TEXT, created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch()),
 UNIQUE(provider,provider_payment_id)
) STRICT;
CREATE TABLE refunds (
 id TEXT PRIMARY KEY, payment_id TEXT NOT NULL REFERENCES payments(id), provider_refund_id TEXT UNIQUE NOT NULL,
 amount INTEGER NOT NULL CHECK(amount>0), status TEXT NOT NULL CHECK(status IN('pending','confirmed','failed')), created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch())
) STRICT;
CREATE TABLE webhook_events (
 provider TEXT, event_id TEXT, event_type TEXT NOT NULL, status TEXT NOT NULL CHECK(status IN('received','processing','processed','failed')),
 received_at INTEGER NOT NULL DEFAULT(unixepoch()), processed_at INTEGER, retry_count INTEGER NOT NULL DEFAULT 0 CHECK(retry_count>=0), error_code TEXT, PRIMARY KEY(provider,event_id)
) STRICT;
CREATE TABLE download_access (
 id TEXT PRIMARY KEY, order_id TEXT NOT NULL, product_id TEXT NOT NULL, file_id TEXT NOT NULL,
 token_hash TEXT NOT NULL UNIQUE, expires INTEGER NOT NULL, revoked_at INTEGER, created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch()),
 FOREIGN KEY(order_id,product_id) REFERENCES order_items(order_id,product_id),
 FOREIGN KEY(product_id,file_id) REFERENCES product_files(product_id,id), UNIQUE(order_id,file_id)
) STRICT;
CREATE TABLE download_logs (
 id INTEGER PRIMARY KEY, access_id TEXT REFERENCES download_access(id),
 requested_at INTEGER NOT NULL DEFAULT(unixepoch()), result TEXT NOT NULL CHECK(result IN('served','denied','missing'))
) STRICT;
CREATE TABLE email_logs (
 id TEXT PRIMARY KEY, dedupe_key TEXT NOT NULL UNIQUE, order_id TEXT REFERENCES orders(id),
 checkout_id TEXT REFERENCES checkout_sessions(id), template TEXT NOT NULL CHECK(template IN('confirmation','delivery','recovery','retry','abandoned','refund')),
 status TEXT NOT NULL CHECK(status IN('queued','sent','failed','suppressed')), sent_at INTEGER, retry_count INTEGER NOT NULL DEFAULT 0 CHECK(retry_count>=0), error_code TEXT, created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch())
) STRICT;
CREATE TABLE customer_consents (
 id TEXT PRIMARY KEY, customer_id TEXT NOT NULL REFERENCES customers(id),
 kind TEXT NOT NULL CHECK(kind IN('marketing_email','checkout_reminder','whatsapp')),
 granted INTEGER NOT NULL CHECK(granted IN(0,1)), recorded_at INTEGER NOT NULL DEFAULT(unixepoch()),
 wording_version TEXT NOT NULL, withdrawn_at INTEGER, UNIQUE(customer_id,kind,recorded_at)
) STRICT;
CREATE TABLE recovery_reminders (
 id TEXT PRIMARY KEY, checkout_id TEXT NOT NULL REFERENCES checkout_sessions(id), step INTEGER NOT NULL CHECK(step>0),
 scheduled_at INTEGER NOT NULL, expires INTEGER NOT NULL CHECK(expires>scheduled_at),
 status TEXT NOT NULL DEFAULT 'scheduled' CHECK(status IN('scheduled','cancelled','sent','failed')),
 created_at INTEGER NOT NULL DEFAULT(unixepoch()), updated_at INTEGER NOT NULL DEFAULT(unixepoch()), UNIQUE(checkout_id,step)
) STRICT;
