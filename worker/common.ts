export interface Env {
  DB: D1Database;
  PRODUCTS: R2Bucket;
  LIMITER?: { limit(data: { key: string }): Promise<{ success: boolean }> };
}
export class Problem extends Error {
  status: number;
  constructor(status: number, code: string) {
    super(code);
    this.status = status;
  }
}
export function check(ok: unknown, code = "invalid_request", status = 400): asserts ok {
  if (!ok) throw new Problem(status, code);
}
export function fields(
  value: unknown,
  allowed: string[],
): asserts value is Record<string, unknown> {
  check(
    value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      Object.keys(value).every((k) => allowed.includes(k)),
  );
}
export const now = () => Math.floor(Date.now() / 1000);
const hex = (data: Uint8Array) => Array.from(data, (b) => b.toString(16).padStart(2, "0")).join("");
export const secret = () => hex(crypto.getRandomValues(new Uint8Array(32)));
export async function hash(value: string) {
  return hex(
    new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))),
  );
}
export function json(value: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(value, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      ...headers,
    },
  });
}
