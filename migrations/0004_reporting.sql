-- One row per verified capture, including subsequently refunded orders.
CREATE VIEW confirmed_sales AS
 SELECT o.id,o.paid_at,o.subtotal,o.discount,p.amount AS gross,
 coalesce((SELECT sum(amount) FROM refunds WHERE payment_id=p.id AND status='confirmed'),0) AS refunded,
 date(o.paid_at,'unixepoch','+330 minutes') AS india_date
 FROM orders o JOIN payments p ON p.order_id=o.id AND p.amount=o.total AND p.currency=o.currency
 WHERE p.verified=1 AND p.status IN ('captured','partially_refunded','refunded')
 AND o.payment_status IN ('paid','partially_refunded','refunded') AND o.paid_at IS NOT NULL;

CREATE VIEW sales_report AS
 WITH clock AS (SELECT date('now','+330 minutes') AS today)
 SELECT count(*) AS paid_orders,coalesce(sum(subtotal),0) AS before_discounts,
 coalesce(sum(discount),0) AS discounts,coalesce(sum(gross),0) AS gross_sales,
 coalesce(sum(refunded),0) AS refunds,coalesce(sum(gross-refunded),0) AS net_collected,
 coalesce(sum(gross)/count(*),0) AS average_order_paise,
 coalesce(sum(gross) FILTER(WHERE india_date=today),0) AS today_sales,
 coalesce(sum(gross) FILTER(WHERE india_date BETWEEN date(today,'-6 days') AND today),0) AS rolling_week_sales,
 coalesce(sum(gross) FILTER(WHERE india_date BETWEEN date(today,'start of month') AND today),0) AS month_sales
 FROM confirmed_sales CROSS JOIN clock;

CREATE VIEW product_sales AS
 SELECT i.product_id,p.kind,sum(i.quantity) AS units,sum(i.line_total) AS before_refunds
 FROM confirmed_sales s JOIN order_items i ON s.id=i.order_id JOIN products p USING(product_id)
 GROUP BY i.product_id,p.kind;

CREATE VIEW activity_report AS SELECT
 (SELECT count(*) FROM customers) AS customers,
 (SELECT count(*) FROM orders WHERE payment_status='pending') AS pending_payments,
 (SELECT count(*) FROM orders WHERE payment_status='failed') AS failed_payments,
 (SELECT count(*) FROM checkout_sessions WHERE status='abandoned') AS abandoned,
 (SELECT count(*) FROM checkout_sessions WHERE recovered_at IS NOT NULL) AS recovered,
 (SELECT count(*) FROM download_logs) AS download_requests;
CREATE VIEW email_report AS SELECT status,count(*) AS messages FROM email_logs GROUP BY status;

-- Recheck immediately before any future dispatch. No scheduler is enabled.
CREATE VIEW due_reminders AS SELECT r.id,r.checkout_id FROM recovery_reminders r
 JOIN checkout_sessions s ON s.id=r.checkout_id
 WHERE r.status='scheduled' AND s.status='abandoned' AND r.scheduled_at<=unixepoch() AND r.expires>unixepoch()
 AND s.expires>unixepoch() AND NOT EXISTS(SELECT 1 FROM orders WHERE checkout_id=s.id AND (paid_at IS NOT NULL OR payment_status='pending'))
 AND (SELECT granted=1 AND withdrawn_at IS NULL FROM customer_consents
 WHERE customer_id=s.customer_id AND kind='checkout_reminder' ORDER BY recorded_at DESC LIMIT 1)=1;

CREATE VIEW deliverable_files AS
 SELECT s.id AS order_id,f.id AS file_id,i.product_id,f.object_key,f.display_name
 FROM confirmed_sales s JOIN orders o ON o.id=s.id JOIN order_items i ON i.order_id=o.id
 JOIN product_files f ON f.product_id=i.product_id AND f.active=1
 WHERE o.payment_status='paid' AND o.status='paid' AND o.fulfilment_status<>'revoked' AND s.refunded=0;
