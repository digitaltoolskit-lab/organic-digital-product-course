import { products, type Product } from "../data/products.ts";
export type Line = { id: string; quantity: number };
export const key = "ptk.checkout.v1";
export const lifetime = 86400000;
export function money(paise: number) {
  return (paise / 100).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: paise % 100 ? 2 : 0,
  });
}
export function calculate(
  lines: Line[],
  catalogue: readonly Product[] = products,
  verifiedDiscountPaise = 0,
) {
  const items = [];
  const seen = new Set<string>();
  let subtotal = 0;
  for (const product of catalogue) {
    const { id, pricePaise, main, maxQuantity } = product;
    if (!product.active || !product.purchasable || seen.has(id)) continue;
    seen.add(id);
    const requested = lines.find((line) => line?.id === id)?.quantity;
    const quantity =
      typeof requested === "number" &&
      Number.isSafeInteger(requested) &&
      requested >= 1 &&
      requested <= maxQuantity
        ? requested
        : main
          ? 1
          : 0;
    if (!quantity) continue;
    const amount = pricePaise * quantity;
    if (
      !Number.isSafeInteger(pricePaise) ||
      pricePaise <= 0 ||
      !Number.isSafeInteger(subtotal + amount)
    )
      throw Error("Invalid catalogue price");
    subtotal += amount;
    items.push({ product, quantity, amount });
  }
  const discount =
    Number.isSafeInteger(verifiedDiscountPaise) &&
    verifiedDiscountPaise > 0 &&
    verifiedDiscountPaise <= subtotal
      ? verifiedDiscountPaise
      : 0;
  const delivery = 0;
  return {
    items,
    subtotal,
    discount,
    delivery,
    total: subtotal - discount + delivery,
    count: items.length,
    lines: items.map(({ product, quantity }) => ({ id: product.id, quantity })),
  };
}
export type Summary = ReturnType<typeof calculate>;
export function select(lines: Line[], id: string, quantity: number) {
  return calculate([...lines.filter((line) => line.id !== id), { id, quantity }]).lines;
}
export function clearCheckoutSession() {
  try {
    sessionStorage.removeItem(key);
  } catch {
    /* Storage may be disabled. */
  }
}
export function restore(now = Date.now()) {
  try {
    const cart = JSON.parse(sessionStorage.getItem(key) || "null");
    if (
      cart?.version === 1 &&
      Array.isArray(cart.lines) &&
      cart.lines.length <= 100 &&
      Number.isSafeInteger(cart.created) &&
      cart.created <= now &&
      Number.isSafeInteger(cart.expires) &&
      cart.expires > now &&
      cart.expires - cart.created <= lifetime
    ) {
      return {
        lines: calculate(cart.lines).lines,
        created: cart.created,
        expires: cart.expires,
        recovered: true,
      };
    }
  } catch {
    /* Ignore malformed or inaccessible storage. */
  }
  return fresh(now);
}
export function fresh(now = Date.now()) {
  return { lines: calculate([]).lines, created: now, expires: now + lifetime, recovered: false };
}
export function save({ lines, created, expires }: ReturnType<typeof fresh>) {
  try {
    sessionStorage.setItem(
      key,
      JSON.stringify({ version: 1, lines: calculate(lines).lines, created, expires }),
    );
  } catch {
    /* Keep the in-memory order usable. */
  }
}
