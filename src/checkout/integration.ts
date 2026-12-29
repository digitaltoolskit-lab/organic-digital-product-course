import type { Line, Summary } from "./cart";
import type { Customer, Field } from "./validation";
export type Permissions = Record<"emailMarketing" | "reminders" | "whatsapp", boolean>;
type Status =
  | "draft"
  | "checkout_started"
  | "payment_pending"
  | "payment_failed"
  | "payment_cancelled"
  | "paid"
  | "abandoned"
  | "recovered"
  | "refunded";
type Draft = { lines: Line[]; customer: Customer; permissions: Permissions; coupon?: string };
type Order = {
  orderId: string;
  status: Status;
  updatedAt: string;
  totalPaise: number;
  currency: "INR";
  lines: Line[];
};
type Verified = Order & { status: "paid"; verified: true };
type CouponResult =
  | { status: "valid"; discountPaise: number }
  | { status: "invalid" | "expired" | "unavailable" };
type Ownership = { orderId: string; guestProof: string };
// Server only. Reprice active IDs and quantities, recheck coupons and ownership,
// verify gateway signatures and amount before marking paid or issuing a download.
// Determine abandonment from server timestamps and payment state, never tab close.
export interface OrderStore {
  saveDraft(input: Draft): Promise<Order>;
  read(input: Ownership): Promise<Order>;
}
export interface Api {
  "POST /api/create-order": (input: Draft & { idempotencyKey: string }) => Promise<Order>;
  "POST /api/verify-payment": (
    input: Ownership & { paymentId: string; signature: string },
  ) => Promise<Verified | { verified: false; status: Status }>;
  "POST /api/razorpay-webhook": (rawBody: Uint8Array, signature: string) => Promise<void>;
  "POST /api/validate-coupon": (input: { lines: Line[]; code: string }) => Promise<CouponResult>;
  "GET /api/order-status": (input: Ownership) => Promise<Order>;
  "POST /api/request-download": (
    input: Ownership & { productId: string },
  ) => Promise<{ expiresAt: string; url: string }>;
}
export type CouponValidator = Api["POST /api/validate-coupon"];
export const paymentLabels = {
  ready: "Pay",
  validating: "Validating",
  processing: "Processing",
  pending: "Payment pending",
  failed: "Payment unsuccessful",
  retry: "Retry payment",
  successful: "Payment successful",
  unavailable: "Pay",
};
export type PaymentState = keyof typeof paymentLabels;
export type PaymentHandler = (
  draft: Draft,
  update: (state: PaymentState) => void,
) => Promise<Verified | { status: "pending" | "failed" | "cancelled" | "unavailable" }>;
export const handlePayment: PaymentHandler = async () => ({ status: "unavailable" });
type EventName =
  | "view_item"
  | "add_to_cart"
  | "remove_from_cart"
  | "begin_checkout"
  | "order_bump_added"
  | "order_bump_removed"
  | "checkout_quantity_changed"
  | "checkout_form_error"
  | "coupon_attempted"
  | "payment_button_clicked"
  | "payment_started"
  | "payment_failed"
  | "payment_cancelled"
  | "payment_pending"
  | "checkout_recovered";
export type Location = "sticky" | "summary" | "offer" | "reset";
type EventData = {
  currency: "INR";
  items: { id: string; name: string; quantity: number; valuePaise: number }[];
  totalPaise: number;
  count: number;
  location?: Location;
  productId?: string;
  field?: Field;
};
export type EventSink = (name: EventName | "purchase", data: EventData) => void;
function payload(summary: Summary): EventData {
  return {
    currency: "INR",
    totalPaise: summary.total,
    count: summary.count,
    items: summary.items.map(({ product, quantity, amount }) => ({
      id: product.id,
      name: product.name,
      quantity,
      valuePaise: amount,
    })),
  };
}
// No analytics provider registered. Never pass form data, coupon text or payment responses.
const tracking: { send?: EventSink } = {};
export function track(
  name: EventName,
  summary: Summary,
  location?: Location,
  productId?: string,
  field?: Field,
) {
  tracking.send?.(name, { ...payload(summary), location, productId, field });
}
export function trackVerifiedPurchase(order: Verified, summary: Summary) {
  if (order.verified === true && order.status === "paid" && order.totalPaise === summary.total)
    tracking.send?.("purchase", payload(summary));
}
