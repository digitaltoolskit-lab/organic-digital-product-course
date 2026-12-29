import { check, fields, hash, json, now, secret, Problem } from "./common.ts";
import { quote } from "./pricing.ts";

export async function checkout(db: D1Database, body: unknown) {
  const { summary: s, coupon } = await quote(db, body);
  const id = crypto.randomUUID(),
    token = secret(),
    expires = now() + 86400;
  await db.batch([
    db
      .prepare(
        "INSERT INTO checkout_sessions(id,owner_hash,coupon_id,subtotal,discount,total,expires) VALUES(?,?,?,?,?,?,?)",
      )
      .bind(id, await hash(token), coupon, s.subtotal, s.discount, s.total, expires),
    ...s.items.map((i) =>
      db
        .prepare(
          "INSERT INTO checkout_items(checkout_id,product_id,product_name,unit_price,quantity,discount,line_total) VALUES(?,?,?,?,?,?,?)",
        )
        .bind(id, i.id, i.name, i.unitPrice, i.quantity, i.discount, i.total),
    ),
  ]);
  return json({ checkoutId: id, expires, summary: s }, 201, {
    "Set-Cookie":
      "ptk_session=" + token + "; HttpOnly; SameSite=Strict; Path=/api; Max-Age=86400; Secure",
  });
}

type Session = { id: string; status: string; expires: number; converted_order: string | null };
export async function own(db: D1Database, request: Request) {
  const token = request.headers
    .get("Cookie")
    ?.match(/(?:^|;\s*)ptk_session=([0-9a-f]{64})(?:;|$)/)?.[1];
  check(token, "unauthorized", 401);
  const session = await db
    .prepare("SELECT id,status,expires,converted_order FROM checkout_sessions WHERE owner_hash=?")
    .bind(await hash(token))
    .first<Session>();
  check(session, "unauthorized", 401);
  if (session.expires <= now() || session.status === "expired") {
    await db
      .prepare(
        "UPDATE checkout_sessions SET status='expired',updated_at=unixepoch() WHERE id=? AND status IN ('active','checkout_started')",
      )
      .bind(session.id)
      .run();
    throw new Problem(410, "expired_session");
  }
  return session;
}
async function lookup(db: D1Database, id: string) {
  return db
    .prepare(
      "SELECT id AS orderId,order_number AS number,total,currency,payment_status AS paymentStatus,fulfilment_status AS fulfilmentStatus,status FROM orders WHERE checkout_id=?",
    )
    .bind(id)
    .first();
}
export async function status(db: D1Database, s: Session, orderId: unknown) {
  check(typeof orderId === "string" && s.converted_order === orderId, "not_found", 404);
  return json(await lookup(db, s.id));
}
export async function order(db: D1Database, session: Session, body: unknown) {
  fields(body, ["checkoutId", "guest"]);
  check(body.checkoutId === session.id, "not_found", 404);
  // Local fixtures only. No free-form PII. A guest label is never access proof.
  const guest = body.guest ?? 1;
  check(
    typeof guest === "number" && Number.isInteger(guest) && guest >= 1 && guest <= 100,
    "invalid_fixture",
  );
  const email = "guest" + guest + "@example.invalid";
  const existing = await lookup(db, session.id);
  if (existing) return json(existing);
  check(["active", "checkout_started"].includes(session.status), "invalid_checkout", 409);
  const id = crypto.randomUUID();
  try {
    await db.batch([
      db
        .prepare(
          "INSERT INTO customers(id,full_name,email,normalized_email) VALUES(?,'Test Guest',?,?) ON CONFLICT(normalized_email) DO NOTHING",
        )
        .bind(crypto.randomUUID(), email, email),
      db
        .prepare(`INSERT INTO orders(id,order_number,customer_id,checkout_id,email_snapshot,subtotal,discount,total)
 SELECT ?,?,c.id,s.id,c.email,s.subtotal,s.discount,s.total FROM checkout_sessions s JOIN customers c ON c.normalized_email=? WHERE s.id=?`)
        .bind(id, "PTK-" + id.slice(0, 13).toUpperCase(), email, session.id),
    ]);
  } catch (error) {
    const retry = await lookup(db, session.id);
    if (retry) return json(retry);
    if (
      error instanceof Error &&
      /coupon_unavailable|invalid_checkout|constraint/i.test(error.message)
    )
      throw new Problem(409, "recheck_checkout");
    throw error;
  }
  return json(await lookup(db, session.id), 201);
}
