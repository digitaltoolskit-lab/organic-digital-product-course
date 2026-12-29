import test from "node:test";
import assert from "node:assert/strict";
import { products, guide } from "../src/data/products.ts";
import {
  calculate,
  select,
  key,
  restore,
  save,
  clearCheckoutSession,
  lifetime,
  money,
} from "../src/checkout/cart.ts";
import { validate } from "../src/checkout/validation.ts";
const [, mega, db] = products;
const line = (p, quantity = 1) => ({ id: p.id, quantity });
const fixture = products.map((p) => ({ ...p, purchasable: true }));
for (const [extras, expected] of [
  [[], 199],
  [[mega], 496],
  [[db], 498],
  [[mega, db], 795],
]) {
  test("fixture INR " + expected, () => {
    const summary = calculate(
      extras.map((p) => line(p)),
      fixture,
    );
    assert.equal(summary.total, expected * 100);
    assert.equal(money(summary.total), "₹" + expected);
    assert.equal(summary.count, 1 + extras.length);
  });
}
test("catalogue, single licences, duplicate and unavailable items", () => {
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  for (const q of [NaN, -1, 0, 1.5, 2, Infinity, "1", "", null]) {
    assert.deepEqual(calculate([line(guide, q), line(mega, q)]).lines, [line(guide)]);
  }
  assert.deepEqual(calculate([line(db), line(mega), line(mega)]).lines, [line(guide), line(mega)]);
  assert.equal(calculate([line(mega)], [guide, { ...mega, active: false }]).count, 1);
  const cart = select(select([], mega.id, 1), mega.id, 1);
  assert.equal(calculate(cart).total, 49600);
  assert.equal(calculate(select(cart, mega.id, 0)).total, 19900);
  assert.equal(calculate([line(mega, 2)], [guide, { ...mega, maxQuantity: 2 }]).total, 79300);
  for (const d of [NaN, Infinity, -2, 50000, 0.2])
    assert.equal(calculate([], products, d).total, 19900);
  assert.equal(calculate([], products, 75).total, 19825);
  assert.equal(money(12345678), "₹1,23,456.78");
});
test("session sanitization and fixed expiry", () => {
  let data = "";
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    value: {
      getItem: () => data,
      setItem: (k, v) => {
        assert.equal(k, key);
        data = v;
      },
      removeItem: () => {
        data = "";
      },
    },
  });
  const now = Date.now();
  const original = {
    version: 1,
    created: now,
    expires: now + lifetime,
    lines: [
      null,
      { id: "unknown", quantity: 1 },
      line(db),
      { ...line(mega), price: 1, email: "fake" },
    ],
  };
  data = JSON.stringify(original);
  const restored = restore(now + 1);
  assert.deepEqual(restored.lines, [line(guide), line(mega)]);
  save(restored);
  assert.deepEqual(JSON.parse(data), { ...original, lines: restored.lines });
  assert.equal(restore(now + lifetime).recovered, false);
  for (const invalid of [
    "{",
    JSON.stringify({ ...original, version: 0 }),
    JSON.stringify({ ...original, expires: now + lifetime + 1 }),
  ]) {
    data = invalid;
    assert.deepEqual(restore(now).lines, [line(guide)]);
  }
  clearCheckoutSession();
  assert.equal(data, "");
  Object.defineProperty(globalThis, "sessionStorage", {
    configurable: true,
    get() {
      throw Error("blocked");
    },
  });
  save(restore());
  clearCheckoutSession();
});
test("customer validation", () => {
  const valid = { name: "आरव", email: "test@example.com", phone: "", code: "+91" };
  for (const name of ["Ana-María", "O’Neil", " O'Neil ", "王", valid.name])
    assert.deepEqual(validate({ ...valid, name }).errors, {});
  for (const name of ["   ", "---", "123"]) assert.ok(validate({ ...valid, name }).errors.name);
  for (const email of ["a..b@email.com", "a@b", "a@.com", "", "a@x-.com"])
    assert.ok(validate({ ...valid, email }).errors.email);
  assert.equal(validate({ ...valid, email: "x@gmial.com" }).suggestion, "x@gmail.com");
  for (const phone of ["1234567890", "123", "abc"])
    assert.ok(validate({ ...valid, phone }).errors.phone);
  assert.deepEqual(validate({ ...valid, phone: "98765 43210" }).errors, {});
  assert.deepEqual(validate({ ...valid, code: "+44", phone: "7700 900123" }).errors, {});
});
