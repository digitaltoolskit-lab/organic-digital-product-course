import { useEffect, useRef, useState } from "react";
import { products, guide } from "../data/products";
import { money, restore, save, fresh, type Line } from "./cart";
import { validate } from "./validation";
type Product = {
  id: string;
  pricePaise: number;
  active: number;
  purchasable: number;
  min_qty: number;
  max_qty: number;
};

type Quote = {
  total: number;
  discount: number;
  currency: string;
  items: { id: string; quantity: number; unitPrice: number }[];
};
type Session = { checkoutId: string; expires: number; orderId?: string };
type Order = { orderId: string; number: string; total: number; paymentStatus: string };
type Phase =
  | "loading"
  | "ready"
  | "validating"
  | "creating"
  | "created"
  | "pending"
  | "failed"
  | "expired";
const key = "ptk.local-order.v1";
const fixture = { name: "Test Guest", email: "guest1@example.invalid", phone: "" };
class ApiError extends Error {}
async function api<T>(path: string, data?: unknown): Promise<T> {
  const response = await fetch("/api/" + path, {
    method: data ? "POST" : "GET",
    credentials: "same-origin",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
    headers: data ? { "Content-Type": "application/json" } : {},
    body: data ? JSON.stringify(data) : undefined,
  });
  if (!response.headers.get("content-type")?.includes("application/json")) throw new Error();
  const result = await response.json();
  if (!response.ok) throw new ApiError(result.error);
  return result;
}
function recovered(): Session | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(key) || "null");
    const uuid = /^[a-f0-9-]{36}$/;
    if (
      s &&
      uuid.test(s.checkoutId) &&
      (!s.orderId || uuid.test(s.orderId)) &&
      Number.isSafeInteger(s.expires)
    )
      return s;
  } catch {
    /* Storage is optional. */
  }
  return null;
}
function readFields(form: HTMLFormElement) {
  const read = (id: string) =>
    (form.querySelector("#checkout-" + id) as HTMLInputElement).value.trim();
  const phone = read("phone").replace(/^\+91\s*/, "");
  const { errors } = validate({ name: read("name"), email: read("email"), code: "+91", phone });
  if (read("phone") && !phone) errors.phone = "Enter a mobile number or leave it blank.";
  if (!errors.name && read("name") !== fixture.name)
    errors.name = "Use Test Guest for this local test.";
  if (!errors.email && read("email") !== fixture.email)
    errors.email = "Use guest1@example.invalid for this local test.";
  return errors;
}
function verify(q: Quote, lines: Line[], catalogue: Product[]) {
  if (
    q.currency !== "INR" ||
    !Number.isSafeInteger(q.total) ||
    q.total < 0 ||
    q.items.length !== lines.length ||
    !lines.every((l) =>
      q.items.some(
        (i) =>
          i.id === l.id &&
          i.quantity === l.quantity &&
          i.unitPrice === catalogue.find((p) => p.id === i.id)?.pricePaise,
      ),
    )
  )
    throw new ApiError("recheck_checkout");
}
export default function useLocalOrder() {
  const [cart, setCart] = useState(() => restore());
  const [catalogue, setCatalogue] = useState<Product[]>([]);
  const [coupon, setCoupon] = useState("");
  const [feedback, setFeedback] = useState("");
  const [session, setSession] = useState(recovered);
  const [order, setOrder] = useState<Order>();
  const [phase, setPhase] = useState<Phase>("loading");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ReturnType<typeof readFields>>({});
  const [version, reload] = useState(0);
  const [quoted, setQuoted] = useState<Quote>();
  const busy = useRef(false);
  const sequence = useRef(0);
  const lines = cart.lines;
  const payload = coupon ? { lines, coupon } : { lines };
  const locked = !!session || busy.current;
  function remember(s: Session | null) {
    setSession(s);
    try {
      if (s) sessionStorage.setItem(key, JSON.stringify(s));
      else sessionStorage.removeItem(key);
    } catch {
      /* Session remains in memory. */
    }
  }
  function fail(e: unknown) {
    const code = e instanceof ApiError ? e.message : "";
    if (["unauthorized", "expired_session", "not_found", "invalid_checkout"].includes(code)) {
      setPhase("expired");
      setMessage("Session expired or replaced. Start a new checkout to continue.");
      return;
    }
    if (code === "recheck_checkout" || code === "product_unavailable") {
      remember(null);
      setOrder(undefined);
      setCoupon("");
      setQuoted(undefined);
      setPhase("failed");
      setMessage("Prices or availability changed. Refresh the quote before continuing.");
      return;
    }
    if (["invalid_coupon", "expired_coupon", "coupon_unavailable"].includes(code)) {
      setCoupon("");
      setFeedback("Coupon unavailable. Check the new total.");
      return;
    }
    setPhase("failed");
    setMessage("Could not reach the local checkout. Retry to check the same order.");
  }
  async function confirmStatus(s: Session, ticket: number) {
    const current = await api<Order>("order-status?orderId=" + encodeURIComponent(s.orderId!));
    if (ticket !== sequence.current) return;
    if (
      current.orderId !== s.orderId ||
      current.paymentStatus !== "pending" ||
      !Number.isSafeInteger(current.total)
    )
      throw new Error();
    setOrder(current);
    setPhase("pending");
  }
  useEffect(() => {
    save(cart);
  }, [cart]);
  useEffect(() => {
    const ticket = ++sequence.current;
    setPhase("loading");
    setMessage("");
    setQuoted(undefined);
    async function load() {
      if (session && session.expires <= Date.now() / 1000) throw new ApiError("expired_session");
      const { products: rows } = await api<{ products: Product[] }>("products");
      if (sequence.current !== ticket) return;
      setCatalogue(rows);
      if (session?.orderId) {
        await confirmStatus(session, ticket);
        return;
      }
      const available = rows.filter(
        (row) =>
          row.active &&
          row.purchasable &&
          row.min_qty === 1 &&
          row.max_qty >= 1 &&
          products.some((p) => p.id === row.id && p.purchasable),
      );
      if (!available.some((row) => row.id === guide.id)) {
        setMessage("The main bundle is unavailable.");
        setPhase("failed");
        return;
      }
      const valid = lines.filter((l) =>
        available.some((row) => row.id === l.id && l.quantity === 1),
      );
      if (valid.length !== lines.length) {
        setCart({ ...cart, lines: valid });
        setCoupon("");
        return;
      }
      const result = await api<Quote>("checkout/quote", payload);
      if (ticket !== sequence.current) return;
      verify(result, lines, rows);
      setQuoted(result);
      setPhase("ready");
    }
    load().catch((e) => {
      if (ticket === sequence.current) fail(e);
    });
    return () => {
      sequence.current++;
    };
    // Requests are keyed by the selection and explicit retries. Sessions created
    // during submission are checked directly, without a second create request.
  }, [cart, coupon, version]);
  useEffect(() => {
    if (!session || ["expired", "creating", "created"].includes(phase)) return;
    const timer = window.setTimeout(
      () => {
        sequence.current++;
        setOrder(undefined);
        setPhase("expired");
        setMessage("Session expired. Start a new checkout.");
      },
      Math.max(0, session.expires * 1000 - Date.now()),
    );
    return () => window.clearTimeout(timer);
  }, [session, phase]);
  function select(legacyId: string, on: boolean) {
    const p = products.find((p) => p.legacyId === legacyId);
    if (!p || !p.purchasable || p.main || locked || !available(p.id)) return;
    sequence.current++;
    setQuoted(undefined);
    setPhase("loading");
    setCoupon("");
    setFeedback("");
    const next = lines.filter((l) => l.id !== p.id);
    if (on) next.push({ id: p.id, quantity: 1 });
    setCart({ ...cart, lines: next });
  }
  function available(id: string) {
    return catalogue.some(
      (row) =>
        row.id === id && row.active && row.purchasable && row.min_qty === 1 && row.max_qty >= 1,
    );
  }
  async function apply(code: string) {
    if (locked || phase !== "ready") return;
    if (coupon) {
      setCoupon("");
      setFeedback("");
      setQuoted(undefined);
      return;
    }
    if (!code.trim()) {
      setFeedback("Enter a coupon code first.");
      return;
    }
    const ticket = ++sequence.current;
    setPhase("validating");
    setFeedback("Checking coupon…");
    try {
      const result = await api<Quote>("validate-coupon", { lines, coupon: code.trim() });
      if (ticket !== sequence.current) return;
      verify(result, lines, catalogue);
      setCoupon(code.trim());
      setFeedback("Coupon applied.");
      setQuoted(undefined);
    } catch (e) {
      if (ticket !== sequence.current) return;
      if (
        e instanceof ApiError &&
        ["expired_coupon", "invalid_coupon", "coupon_unavailable"].includes(e.message)
      ) {
        setFeedback(
          e.message === "expired_coupon" ? "Coupon expired." : "Coupon invalid or unavailable.",
        );
        setPhase("ready");
      } else {
        setFeedback("");
        fail(e);
      }
    }
  }
  function review(form: HTMLFormElement) {
    if (phase !== "ready" || !quoted || busy.current) return false;
    const problems = readFields(form);
    setErrors(problems);
    const first = Object.keys(problems)[0];
    if (first) {
      form.querySelector<HTMLInputElement>("#checkout-" + first)?.focus();
      return false;
    }
    return true;
  }
  async function create() {
    if (busy.current || phase !== "ready" || !quoted) return;
    busy.current = true;
    const ticket = ++sequence.current;
    setPhase("creating");
    setMessage("");
    try {
      let current = session;
      if (!current) {
        const result = await api<Session & { summary: Quote }>("checkout", payload);
        verify(result.summary, lines, catalogue);
        if (result.summary.total !== quoted.total) throw new ApiError("recheck_checkout");
        current = { checkoutId: result.checkoutId, expires: result.expires };
        remember(current);
      }
      if (current.expires <= Date.now() / 1000) throw new ApiError("expired_session");
      const pending = await api<Order>("create-order", {
        checkoutId: current.checkoutId,
        guest: 1,
      });
      current = { ...current, orderId: pending.orderId };
      remember(current);
      setPhase("created");
      await confirmStatus(current, ticket);
    } catch (e) {
      fail(e);
    } finally {
      busy.current = false;
    }
  }
  function restart() {
    if (busy.current) return;
    remember(null);
    setOrder(undefined);
    setCoupon("");
    setFeedback("");
    setErrors({});
    setCart({ ...fresh(), lines });
    setPhase("loading");
    setQuoted(undefined);
  }
  return {
    fixture,
    errors,
    review,
    select,
    available,
    lines,
    catalogue,
    phase,
    locked,
    apply,
    feedback,
    coupon,
    create,
    order,
    quoted,
    confirm: "Create local test order",
    again: "Start another order",
    total: order ? money(order.total) : quoted ? money(quoted.total) : "…",
    note: "Local test only. Use Test Guest and guest1@example.invalid. Phone is optional. Payment is unavailable.",
    action: {
      ready: "Review order",
      loading: "Updating",
      validating: "Validating",
      creating: "Creating order",
      created: "Order created",
      pending: "Payment pending",
      failed: "Retry",
      expired: "Restart checkout",
    }[phase],
    message:
      message ||
      (order
        ? "Order " +
          order.number +
          " · " +
          money(order.total) +
          " · Awaiting payment. Payment unavailable."
        : ""),
    retry: () => {
      if (phase === "expired") restart();
      else reload((n) => n + 1);
    },
    restart,
  };
}
