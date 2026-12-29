import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync, readdirSync } from "node:fs";
import worker from "../worker/index.ts";
import { price, catalogue } from "../worker/pricing.ts";
import { issue, metadata, brevo } from "../worker/delivery.ts";
import { products } from "../src/data/products.ts";
import { calculate } from "../src/checkout/cart.ts";

// Use Wrangler's installed emulator. No persisted bindings or network clients.
const { getPlatformProxy } = createRequire(import.meta.url)("wrangler");
const mf = await getPlatformProxy({
  configPath: "wrangler.local.jsonc",
  persist: false,
  remoteBindings: false,
});
let env, db;
const stmt = (sql, ...args) => db.prepare(sql).bind(...args);
const run = (...args) => stmt(...args).run();
const first = (...args) => stmt(...args).first();
before(async () => {
  db = mf.env.DB;
  env = mf.env;
  for (const path of readdirSync("migrations")
    .filter((n) => n.endsWith(".sql"))
    .sort()) {
    const sql = readFileSync("migrations/" + path, "utf8")
      .replace(/^--.*$/gm, "")
      .trim();
    await db.batch(
      sql.split(/;\s*(?=CREATE |INSERT INTO products)/).map((x) => db.prepare(x.trim())),
    );
  }
});
after(() => mf.dispose());
const origin = "http://localhost";
const call = (path, body, cookie = "", headers = {}) =>
  worker.fetch(
    new Request(origin + "/api/" + path, {
      headers: { Origin: origin, "Content-Type": "application/json", Cookie: cookie, ...headers },
      method: body ? "POST" : "GET",
      body: JSON.stringify(body),
    }),
    env,
  );
const [a, b, c] = products.map((p) => ({ id: p.id, quantity: 1 }));
const cart = { lines: [a, b] };
async function start(input = cart) {
  const response = await call("checkout", input);
  assert.equal(response.status, 201);
  const { checkoutId } = await response.json();
  const cookie = response.headers.get("set-cookie").split(";")[0];
  return {
    checkoutId,
    cookie,
    create: (guest = 1) => call("create-order", { checkoutId, guest }, cookie),
  };
}
test("catalogue parity and isolated price fixtures", async () => {
  const rows = await catalogue(db);
  assert.equal(rows.length, 3);
  for (const [i, row] of rows.entries()) {
    const p = products[i];
    assert.deepEqual(
      [row.id, row.name, row.pricePaise, row.image, !!row.purchasable, row.max_qty],
      [p.id, p.name, p.pricePaise, p.image, p.purchasable, p.maxQuantity],
    );
  }
  const fixture = rows.map((p) => ({ ...p, purchasable: 1 }));
  for (const [lines, total] of [
    [[a], 19900],
    [[a, b], 49600],
    [[a, c], 49800],
    [[a, b, c], 79500],
  ]) {
    assert.equal(price(lines, fixture).total, total);
    assert.equal(
      calculate(
        lines,
        products.map((p) => ({ ...p, purchasable: true })),
      ).total,
      total,
    );
  }
  assert(!JSON.stringify(await (await call("products")).json()).includes("object_key"));
});
test("invalid, disabled, repeated, tampered, foreign origin, oversized", async () => {
  for (const lines of [
    [b],
    [a, c],
    [a, a],
    [a, { id: "bad", quantity: 1 }],
    [{ ...a, price: 1 }],
    ...[0, -1, 0.1, 2, 999, "1", null].map((quantity) => [{ ...a, quantity }]),
  ]) {
    assert.equal((await call("checkout/quote", { lines })).status, 400);
  }
  assert.equal((await call("checkout", { ...cart, total: 1 })).status, 400);
  assert.equal(
    (await call("checkout", cart, "", { Origin: "https://example.invalid" })).status,
    403,
  );
  assert.equal((await call("checkout", { data: "x".repeat(9000) })).status, 413);
  assert.equal((await call("checkout")).status, 405);
  assert.equal((await call("checkout", cart, "", { "Content-Type": "text/plain" })).status, 415);
  assert.equal((await call("verify-payment", { paid: true })).status, 503);
  assert.equal((await brevo.send("demo")).sent, false);
});
test("expiry, atomic snapshots, races, constraints and repricing", async () => {
  const expired = await start();
  await run("UPDATE checkout_sessions SET created_at=1,expires=2 WHERE id=?", expired.checkoutId);
  assert.equal((await expired.create()).status, 410);
  const s = await start();
  const results = await Promise.all([s.create(), s.create(), s.create()]);
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 200, 201]);
  const pending = await start();
  await run("UPDATE products SET price=30000 WHERE product_id=?", b.id);
  assert.equal((await pending.create()).status, 409);
  assert.equal((await first("SELECT count(*) n FROM order_items")).n, 2);
  assert.equal(
    (await first("SELECT unit_price FROM order_items WHERE product_id=?", b.id)).unit_price,
    29700,
  );
  await assert.rejects(run("UPDATE products SET price=-1"));
  await assert.rejects(run("UPDATE order_items SET quantity=0"));
  await run("UPDATE products SET price=29700 WHERE product_id=?", b.id);
});
test("coupon windows, caps, eligibility, global and customer limits under contention", async () => {
  await run(
    "INSERT INTO coupons(id,code,fixed,starts,expires,active,usage_limit) VALUES('C','FIXTURE',999999,0,unixepoch()+600,1,1)",
  );
  await run("INSERT INTO coupon_products VALUES('C',?)", b.id);
  const input = { ...cart, coupon: "FIXTURE" };
  const coupon = () => call("validate-coupon", input);
  assert.equal((await (await coupon()).json()).total, 19900);
  const x = await start(input),
    y = await start(input);
  const results = await Promise.all([x.create(2), y.create(3)]);
  assert.deepEqual(results.map((r) => r.status).sort(), [201, 409]);
  assert.equal((await coupon()).status, 400);
  await run("UPDATE coupons SET expires=1 WHERE id='C'");
  assert.equal((await (await coupon()).json()).error, "expired_coupon");
  await run(
    "INSERT INTO coupons(id,code,basis_points,max_discount,starts,expires,active,customer_limit) VALUES('B','BPS',1000,4000,0,unixepoch()+600,1,1)",
  );
  const percent = { ...cart, coupon: "BPS" };
  const summary = await (await call("validate-coupon", percent)).json();
  assert.equal(summary.total, 45600);
  assert.equal(
    summary.items.reduce((n, i) => n + i.total, 0),
    45600,
  );
  const p = await start(percent),
    q = await start(percent);
  assert.deepEqual(
    (await Promise.all([p.create(4), q.create(4)])).map((r) => r.status).sort(),
    [201, 409],
  );
  assert.equal((await first("SELECT count(*) n FROM coupon_redemptions")).n, 2);
});
test("private R2 and verified access, expiry, rotation, revocation, refunds and reporting", async () => {
  const s = await start({ lines: [a] });
  const { orderId } = await (await s.create()).json();
  await run(
    "INSERT INTO product_files(id,product_id,display_name,object_key,file_type,version,display_order,active) VALUES('F',?,'sample.txt','fiction','text','1',1,1),('G',?,'other.txt','other','text','1',2,1)",
    a.id,
    b.id,
  );
  await assert.rejects(issue(db, orderId, "F"));
  await run(
    "UPDATE orders SET status='paid',payment_status='paid',paid_at=unixepoch() WHERE id=?",
    orderId,
  );
  await assert.rejects(issue(db, orderId, "F"));
  await run(
    "INSERT INTO payments(id,order_id,provider,provider_order_id,provider_payment_id,amount,currency,status,verified) VALUES('P',?,'fixture','O','T',19900,'INR','captured',1)",
    orderId,
  );
  await assert.rejects(issue(db, orderId, "G"));
  const token = await issue(db, orderId, "F");
  const request = (t = token, fileId = "F") =>
    call("request-download", { orderId, fileId }, s.cookie, { Authorization: "Bearer " + t });
  assert.equal(await metadata(env.PRODUCTS, "fiction"), null);
  assert.equal((await request()).status, 404);
  await env.PRODUCTS.put("fiction", "dummy");
  assert.equal((await metadata(env.PRODUCTS, "fiction")).size, 5);
  assert.equal(await (await request()).text(), "dummy");
  assert.equal((await request(token, "G")).status, 404);
  await run("UPDATE download_access SET expires=1");
  assert.equal((await request()).status, 404);
  const newer = await issue(db, orderId, "F");
  assert.equal((await request()).status, 404);
  assert.equal((await request(newer)).status, 200);
  const other = await start();
  assert.equal(
    (
      await call("request-download", { orderId, fileId: "F" }, other.cookie, {
        Authorization: "Bearer " + newer,
      })
    ).status,
    404,
  );
  await run("UPDATE download_access SET revoked_at=unixepoch()");
  assert.equal((await request(newer)).status, 404);
  await assert.rejects(issue(db, orderId, "F"));
  await run("UPDATE download_access SET revoked_at=NULL");
  await run(
    "INSERT INTO refunds(id,payment_id,provider_refund_id,amount,status) VALUES('R','P','RF',19900,'confirmed')",
  );
  assert.equal((await request(newer)).status, 404);
  await assert.rejects(issue(db, orderId, "F"));
  const report = await first("SELECT * FROM sales_report");
  assert.equal(report.paid_orders, 1);
  assert.equal(report.net_collected, 0);
  for (const view of ["activity_report", "product_sales", "email_report", "due_reminders"])
    await first("SELECT * FROM " + view);
});
