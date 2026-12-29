CREATE UNIQUE INDEX main_product ON products(kind) WHERE kind='main' AND active=1;
CREATE INDEX file_lookup ON product_files(product_id,active,display_order);
CREATE INDEX stale_sessions ON checkout_sessions(status,expires);
CREATE INDEX customer_orders ON orders(customer_id,created_at);
CREATE INDEX sales_date ON orders(payment_status,paid_at);
CREATE INDEX order_events ON order_history(order_id,created_at);
CREATE INDEX sold_products ON order_items(product_id);
CREATE INDEX coupon_usage ON coupon_redemptions(coupon_id,customer_id);
CREATE INDEX payment_lookup ON payments(provider,provider_order_id);
CREATE UNIQUE INDEX one_capture ON payments(order_id) WHERE verified=1 AND status IN ('captured','partially_refunded','refunded');
CREATE INDEX refunds_lookup ON refunds(payment_id,status);
CREATE INDEX access_log ON download_logs(access_id,requested_at);
CREATE INDEX reminders_due ON recovery_reminders(status,scheduled_at);
CREATE UNIQUE INDEX one_delivery ON email_logs(order_id,template) WHERE template IN('confirmation','delivery');

-- Atomically recheck prices and session state before snapshotting the cart.
CREATE TRIGGER order_guard BEFORE INSERT ON orders BEGIN
 SELECT RAISE(ABORT,'invalid_checkout') WHERE NOT EXISTS (
 SELECT 1 FROM checkout_sessions s WHERE s.id=NEW.checkout_id
 AND s.status IN ('active','checkout_started') AND s.expires>unixepoch()
 AND NEW.total=s.total AND NEW.subtotal=s.subtotal AND NEW.discount=s.discount
 AND NEW.total=(SELECT SUM(line_total) FROM checkout_items WHERE checkout_id=s.id)
 AND NEW.discount=(SELECT SUM(discount) FROM checkout_items WHERE checkout_id=s.id)
 AND EXISTS (SELECT 1 FROM checkout_items i JOIN products p USING(product_id) WHERE i.checkout_id=s.id AND p.kind='main')
 AND NOT EXISTS (SELECT 1 FROM checkout_items i JOIN products p USING(product_id) WHERE i.checkout_id=s.id
 AND (p.price<>i.unit_price OR p.active=0 OR p.purchasable=0 OR i.quantity NOT BETWEEN p.min_qty AND p.max_qty)));
END;

CREATE TRIGGER reserve_coupon BEFORE INSERT ON coupon_redemptions BEGIN
 SELECT RAISE(ABORT,'coupon_unavailable') WHERE NOT EXISTS(
 SELECT 1 FROM coupons c JOIN orders o ON o.id=NEW.order_id JOIN checkout_sessions s ON s.id=o.checkout_id
 WHERE c.id=NEW.coupon_id AND s.coupon_id=c.id AND c.active=1 AND unixepoch()>=c.starts AND unixepoch()<c.expires
 AND o.subtotal>=c.min_order AND NEW.amount=o.discount
 AND (c.usage_limit IS NULL OR (SELECT COUNT(*) FROM coupon_redemptions r WHERE r.coupon_id=c.id)<c.usage_limit)
 AND (c.customer_limit IS NULL OR (SELECT COUNT(*) FROM coupon_redemptions r WHERE r.coupon_id=c.id AND r.customer_id=NEW.customer_id)<c.customer_limit)
 AND NEW.amount=(SELECT min(base,coalesce(c.max_discount,base),coalesce(c.fixed,base*c.basis_points/10000)) FROM
 (SELECT sum(i.quantity*i.unit_price) AS base FROM checkout_items i WHERE i.checkout_id=o.checkout_id
 AND (NOT EXISTS(SELECT 1 FROM coupon_products WHERE coupon_id=c.id)
 OR EXISTS(SELECT 1 FROM coupon_products WHERE coupon_id=c.id AND product_id=i.product_id)))));
END;

CREATE TRIGGER order_snapshot AFTER INSERT ON orders BEGIN
 INSERT INTO order_items SELECT NEW.id,product_id,product_name,unit_price,quantity,discount,line_total
 FROM checkout_items WHERE checkout_id=NEW.checkout_id;
 INSERT INTO coupon_redemptions(order_id,customer_id,coupon_id,amount)
 SELECT NEW.id,NEW.customer_id,coupon_id,NEW.discount FROM checkout_sessions WHERE id=NEW.checkout_id AND coupon_id IS NOT NULL;
 UPDATE checkout_sessions SET status='payment_pending',customer_id=NEW.customer_id,converted_order=NEW.id,
 last_activity=unixepoch(),updated_at=unixepoch() WHERE id=NEW.checkout_id;
 INSERT INTO order_history(order_id,status,payment_status,fulfilment_status)
 VALUES(NEW.id,NEW.status,NEW.payment_status,NEW.fulfilment_status);
END;
CREATE TRIGGER status_history AFTER UPDATE OF status,payment_status,fulfilment_status ON orders BEGIN
 INSERT INTO order_history(order_id,status,payment_status,fulfilment_status)
 VALUES(NEW.id,NEW.status,NEW.payment_status,NEW.fulfilment_status);
END;
