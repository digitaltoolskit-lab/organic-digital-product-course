import { check, fields, json, Problem, type Env } from "./common.ts";
import { quote, catalogue } from "./pricing.ts";
import { checkout, order, own, status } from "./orders.ts";
import { download } from "./delivery.ts";
const disabled = ["create-payment", "verify-payment", "razorpay-webhook", "resend-download"];
const reads = ["health", "products", "order-status"];
const writes = [
  "checkout",
  "checkout/quote",
  "create-order",
  "validate-coupon",
  "request-download",
  ...disabled,
];
async function body(request: Request) {
  check(
    request.headers.get("Content-Type")?.split(";")[0].trim() === "application/json",
    "json_required",
    415,
  );
  const max = 8192;
  check(Number(request.headers.get("Content-Length")) <= max, "too_large", 413);
  const reader = request.body?.getReader();
  check(reader);
  const bytes = new Uint8Array(max);
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    check(length + value.length <= max, "too_large", 413);
    bytes.set(value, length);
    length += value.length;
  }
  try {
    return JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, length)),
    ) as unknown;
  } catch {
    throw new Problem(400, "invalid_json");
  }
}
async function route(request: Request, env: Env) {
  const url = new URL(request.url);
  const path = url.pathname.slice(5);
  check(
    url.pathname.startsWith("/api/") && (reads.includes(path) || writes.includes(path)),
    "not_found",
    404,
  );
  const method = reads.includes(path) ? "GET" : "POST";
  if (request.method !== method)
    return json({ error: "method_not_allowed" }, 405, { Allow: method });
  if (disabled.includes(path)) return json({ error: "integration_unavailable" }, 503);
  const origin = request.headers.get("Origin");
  const site = request.headers.get("Sec-Fetch-Site");
  check(
    (!site || site === "same-origin" || site === "none") &&
      (origin === url.origin || (!origin && method === "GET")),
    "forbidden",
    403,
  );
  if (env.LIMITER)
    check(
      (await env.LIMITER.limit({ key: request.headers.get("CF-Connecting-IP") ?? "local" }))
        .success,
      "slow_down",
      429,
    );
  if (path === "health") return json({ ok: true });
  if (path === "products") return json({ products: await catalogue(env.DB) });
  if (path === "order-status")
    return status(env.DB, await own(env.DB, request), url.searchParams.get("orderId"));
  const data = await body(request);
  if (path === "checkout/quote" || path === "validate-coupon")
    return json((await quote(env.DB, data, path === "validate-coupon")).summary);
  if (path === "checkout") return checkout(env.DB, data);
  const session = await own(env.DB, request);
  if (path === "create-order") return order(env.DB, session, data);
  fields(data, ["orderId", "fileId"]);
  check(
    typeof data.orderId === "string" &&
      data.orderId === session.converted_order &&
      typeof data.fileId === "string",
    "not_found",
    404,
  );
  return download(env, data.orderId, data.fileId, request.headers.get("Authorization"));
}
export default {
  async fetch(request: Request, env: Env) {
    try {
      return await route(request, env);
    } catch (e) {
      return e instanceof Problem
        ? json({ error: e.message }, e.status)
        : json({ error: "internal_error" }, 500);
    }
  },
};
