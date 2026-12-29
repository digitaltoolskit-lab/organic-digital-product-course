import assert from "node:assert/strict";
const origin = "http://127.0.0.1:8787";
const call = (path, data, cookie = "") =>
  fetch(origin + "/api/" + path, {
    method: data ? "POST" : "GET",
    headers: { Origin: origin, "Content-Type": "application/json", Cookie: cookie },
    body: JSON.stringify(data),
  });
for (const path of ["/", "/checkout", "/some-client-route"]) {
  const response = await fetch(origin + path);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /id="root"/);
  const asset = html.match(/src="(\/assets\/[^"]+.js)"/)[1];
  assert.match((await fetch(origin + asset)).headers.get("content-type"), /javascript/);
}
console.log("Static assets and SPA routes OK");
assert.equal((await call("health")).status, 200);
assert.equal((await (await call("products")).json()).products.length, 3);
for (const path of ["missing", "orders", "customers", "payments", "coupons", "download-tokens"]) {
  const response = await call(path);
  assert.equal(response.status, 404);
  assert.match(response.headers.get("content-type"), /json/);
}
for (const path of ["verify-payment", "create-payment", "razorpay-webhook", "resend-download"])
  assert.equal((await call(path, {})).status, 503);
const cart = { lines: ["PTK-001", "PTK-002"].map((id) => ({ id, quantity: 1 })) };
assert.equal((await (await call("checkout/quote", cart)).json()).total, 49600);
const checkout = await call("checkout", cart);
assert.equal(checkout.status, 201);
const cookie = checkout.headers.get("set-cookie").split(";")[0];
const { checkoutId } = await checkout.json();
const responses = await Promise.all(
  Array.from({ length: 5 }, () => call("create-order", { checkoutId }, cookie)),
);
assert.equal(responses.filter((r) => r.status === 201).length, 1);
const orders = await Promise.all(responses.map((r) => r.json()));
const { orderId } = orders[0];
assert.ok(
  orderId &&
    orders.every(
      (o) => o.orderId === orderId && o.total === 49600 && o.paymentStatus === "pending",
    ),
);
assert.equal((await call("order-status?orderId=" + orderId)).status, 401);
assert.equal((await call("order-status?orderId=" + orderId, undefined, cookie)).status, 200);
assert.equal((await call("request-download", { orderId, fileId: "sample" }, cookie)).status, 404);
console.log("API, unavailable integrations, five parallel creates, ownership and unpaid access OK");
