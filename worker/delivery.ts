import { hash, secret, now, check, type Env } from "./common.ts";
// Internal only. Pass the raw capability to the future verified delivery channel, never JSON.
export async function issue(db: D1Database, orderId: string, fileId: string, lifetime = 900) {
  check(Number.isInteger(lifetime) && lifetime > 0 && lifetime <= 3600);
  const token = secret();
  const result = await db
    .prepare(`INSERT INTO download_access(id,order_id,product_id,file_id,token_hash,expires)
 SELECT ?,order_id,product_id,file_id,?,? FROM deliverable_files WHERE order_id=? AND file_id=?
 ON CONFLICT(order_id,file_id) DO UPDATE SET token_hash=excluded.token_hash,expires=excluded.expires,updated_at=unixepoch()
 WHERE download_access.revoked_at IS NULL`)
    .bind(crypto.randomUUID(), await hash(token), now() + lifetime, orderId, fileId)
    .run();
  check(result.meta.changes === 1, "not_found", 404);
  return token;
}
export async function metadata(bucket: R2Bucket, key: string) {
  const file = await bucket.head(key);
  return file ? { size: file.size, etag: file.etag } : null;
}
export async function download(
  env: Env,
  orderId: string,
  fileId: string,
  authorization: string | null,
) {
  const token = authorization?.match(/^Bearer ([0-9a-f]{64})$/)?.[1];
  const row = token
    ? await env.DB.prepare(`SELECT a.id,f.object_key,f.display_name FROM download_access a
 JOIN deliverable_files f USING(order_id,file_id,product_id)
 WHERE a.order_id=? AND a.file_id=? AND a.token_hash=? AND a.revoked_at IS NULL AND a.expires>unixepoch()`)
        .bind(orderId, fileId, await hash(token))
        .first<{ id: string; object_key: string; display_name: string }>()
    : null;
  const object = row ? await env.PRODUCTS.get(row.object_key) : null;
  await env.DB.prepare("INSERT INTO download_logs(access_id,result) VALUES(?,?)")
    .bind(row?.id ?? null, !row ? "denied" : object ? "served" : "missing")
    .run();
  check(row && object, "not_found", 404);
  return new Response(object.body, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Disposition": "attachment; filename*=UTF-8''" + encodeURIComponent(row.display_name),
    },
  });
}
export interface Razorpay {
  // Verify signed raw bytes, unique event, owner, provider IDs, amount, INR and capture before fulfilment.
  verify(
    raw: Uint8Array,
    signature: string,
    expected: {
      orderId: string;
      providerOrderId: string;
      amount: number;
      currency: "INR";
      customerId: string;
    },
  ): Promise<{ captured: true; providerPaymentId: string; eventId: string }>;
}
export interface Mailer {
  send(messageId: string): Promise<{ sent: boolean }>;
}
export const brevo: Mailer = {
  async send() {
    return { sent: false };
  },
};
