import { check, fields, now } from "./common.ts";
export type Product = {
  id: string;
  name: string;
  pricePaise: number;
  kind: "main" | "addon";
  active: number;
  purchasable: number;
  min_qty: number;
  max_qty: number;
};
export async function catalogue(db: D1Database) {
  return (
    await db
      .prepare(`SELECT product_id AS id,name,description,category,kind,price AS pricePaise,reference_price AS referencePaise,
 currency,image,active,purchasable,display_order,min_qty,max_qty FROM products WHERE active=1 ORDER BY display_order`)
      .all<Product>()
  ).results;
}
export function price(lines: unknown, products: Product[]) {
  check(Array.isArray(lines) && lines.length > 0 && lines.length <= 10);
  const seen = new Set();
  const items = lines.map((line) => {
    fields(line, ["id", "quantity"]);
    const { id, quantity } = line;
    const product = products.find((p) => p.id === id);
    check(product && product.active && product.purchasable, "product_unavailable");
    check(!seen.has(id), "duplicate_product");
    seen.add(id);
    check(
      typeof quantity === "number" &&
        Number.isSafeInteger(quantity) &&
        quantity >= product.min_qty &&
        quantity <= product.max_qty,
      "invalid_quantity",
    );
    return {
      id: product.id,
      name: product.name,
      quantity,
      unitPrice: product.pricePaise,
      discount: 0,
      total: quantity * product.pricePaise,
    };
  });
  check(
    products.some((p) => p.kind === "main" && seen.has(p.id)),
    "main_required",
  );
  const subtotal = items.reduce((n, i) => n + i.total, 0);
  check(Number.isSafeInteger(subtotal) && subtotal > 0 && subtotal <= 1e9, "invalid_total");
  return { items, subtotal, total: subtotal, discount: 0, currency: "INR", delivery: 0 };
}
type Coupon = {
  id: string;
  fixed: number | null;
  basis_points: number;
  max_discount: number | null;
  min_order: number;
  starts: number;
  expires: number;
  active: number;
  usage_limit: number | null;
  used: number;
};
export async function quote(db: D1Database, body: unknown, requireCode = false) {
  fields(body, ["lines", "coupon"]);
  const summary = price(body.lines, await catalogue(db));
  if (body.coupon === undefined && !requireCode) return { summary, coupon: null };
  check(
    typeof body.coupon === "string" && /^[a-zA-Z0-9_-]{1,64}$/.test(body.coupon),
    "invalid_coupon",
  );
  const c = await db
    .prepare(
      "SELECT c.*,(SELECT count(*) FROM coupon_redemptions WHERE coupon_id=c.id) used FROM coupons c WHERE code=?",
    )
    .bind(body.coupon)
    .first<Coupon>();
  check(c?.active && c.starts <= now() && summary.subtotal >= c.min_order, "invalid_coupon");
  check(now() < c.expires, "expired_coupon");
  check(c.usage_limit === null || c.used < c.usage_limit, "coupon_unavailable");
  const ids = (
    await db
      .prepare("SELECT product_id FROM coupon_products WHERE coupon_id=?")
      .bind(c.id)
      .all<{ product_id: string }>()
  ).results;
  const eligible = summary.items.filter(
    (i) => !ids.length || ids.some((row) => row.product_id === i.id),
  );
  const base = eligible.reduce((n, i) => n + i.total, 0);
  const discount = Math.min(
    base,
    c.max_discount ?? base,
    c.fixed ?? Math.floor((base * c.basis_points) / 10000),
  );
  check(discount > 0, "invalid_coupon");
  // Carry fractional paise forward so allocations sum exactly to the discount.
  let cumulative = 0,
    allocated = 0;
  for (const item of eligible) {
    cumulative += item.total;
    const next = Number((BigInt(cumulative) * BigInt(discount)) / BigInt(base));
    item.discount = next - allocated;
    item.total -= item.discount;
    allocated = next;
  }
  summary.discount = discount;
  summary.total -= discount;
  return { summary, coupon: c.id };
}
