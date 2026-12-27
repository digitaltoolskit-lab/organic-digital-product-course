import { useEffect, useRef, useState } from "react";
import BrandLogo from "./BrandLogo";

export const checkoutPath = "/checkout";
export const checkoutHref = `${import.meta.env.BASE_URL}checkout`;
export const guideHref = import.meta.env.BASE_URL;
export const offerPrice = 199;
function Icon({
  type,
  className = "size-5",
}: {
  type: "lock" | "arrow" | "back" | "check" | "box";
  className?: string;
}) {
  const paths = {
    lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2",
    arrow: "M4 12h15m-6-6 6 6-6 6",
    back: "M20 12H5m6-6-6 6 6 6",
    check: "m5 12 4 4L19 6",
    box: "m3 7 9-4 9 4v10l-9 4-9-4zm0 0 9 4 9-4m-9 4v10",
  };
  return (
    <svg
      className={className}
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[type]} />
    </svg>
  );
}

const extras = [
  {
    id: "products",
    name: "60+ Digital Products Mega Bundle",
    short: "Digital Products Mega Bundle",
    detail: "Ready-to-sell products with Master Resell Rights (MRR).",
    features: [
      "Fully editable templates",
      "Keep 100% of resale profits",
      "Instant downloads",
      "No technical skills needed",
      "Lifetime access",
      "Free future updates",
    ],
    price: 297,
  },
  {
    id: "database",
    name: "PAN India Database Bundle",
    short: "PAN India Database",
    detail: "Business and consumer data for lead generation across India.",
    features: [
      "Companies, shops and startups",
      "Professional contacts",
      "Phone numbers and emails",
      "Business and consumer addresses",
    ],
    price: 299,
  },
];
const fields = [
  { id: "name", label: "Full name", type: "text", placeholder: "Your name" },
  { id: "phone", label: "Phone", type: "tel", placeholder: "+91 00000 00000" },
  { id: "email", label: "Email address", type: "email", placeholder: "you@example.com" },
];

const ebookValue = 6280;

function ExtraArt({ item }: { item: (typeof extras)[number] }) {
  const preview = useRef<HTMLDialogElement>(null);
  const src = `${guideHref}extra-${item.id}.webp`;
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Enlarge ${item.name} cover`}
        onClick={() => preview.current?.showModal()}
        className="relative shrink-0 cursor-zoom-in overflow-hidden rounded-lg shadow-sm"
      >
        <img src={src} alt="" width="1000" height="1000" className="size-16 lg:size-20" />
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="absolute right-0 bottom-0 size-5 rounded-tl-md bg-black/70 p-1 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15l7 7M6 10h8m-4-4v8" />
        </svg>
      </button>
      <dialog
        ref={preview}
        aria-label={item.name}
        className="m-auto w-[min(92vw,85dvh,760px)] rounded-xl backdrop:bg-slate-950/75"
      >
        <img src={src} alt={item.name} width="1000" height="1000" className="w-full" />
        <button
          type="button"
          aria-label="Close product image"
          onClick={() => preview.current?.close()}
          className="absolute right-2 top-2 size-10 cursor-pointer rounded-full border border-white/60 bg-black/80 text-xl text-white"
        >
          ×
        </button>
      </dialog>
    </>
  );
}
function PaymentPreview() {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  function checkCoupon() {
    setMessage(
      code.trim()
        ? "Coupons aren’t enabled in this preview. Your total hasn’t changed."
        : "Enter a coupon code first.",
    );
  }

  return (
    <div className="mb-3 text-[13px]">
      <details className="group">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-[#17468b] hover:underline [&::-webkit-details-marker]:hidden">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-4 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          >
            <path d="M3 3h10l9 9-10 10-9-9Z" />
            <circle cx="8" cy="8" r="1.5" />
          </svg>
          <span>
            Have a coupon? <span className="group-open:hidden">Click here to enter your code</span>
          </span>
        </summary>
        <div className="mb-3 flex gap-2">
          <input
            aria-label="Coupon code"
            placeholder="Coupon code"
            value={code}
            maxLength={64}
            onChange={(event) => {
              setCode(event.target.value);
              setMessage("");
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                checkCoupon();
              }
            }}
            className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 px-3 text-[16px] placeholder:text-[13px]"
          />
          <button
            type="button"
            onClick={checkCoupon}
            className="rounded-lg bg-[#10243d] px-4 font-bold text-white hover:bg-[#1c385c]"
          >
            Apply
          </button>
        </div>
        <p role="status" className="mb-3 text-[12px] text-slate-600 empty:hidden">
          {message}
        </p>
      </details>
      <div className="mb-2 flex items-center justify-between">
        <h2 className="font-sans text-[17px] font-bold">Payment</h2>
        <span className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
          <Icon type="lock" className="size-3.5" /> Preview only
        </span>
      </div>
      <div className="overflow-hidden rounded-xl border border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5">
          <span className="flex items-center gap-2 font-semibold">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5 text-slate-600"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <rect x="2" y="5" width="20" height="14" rx="3" />
              <path d="M2 10h20M6 15h4" />
            </svg>
            Cards &amp; NetBanking
          </span>
          <span className="font-sans text-[14px] font-extrabold italic text-[#164796]">
            Razorpay
          </span>
        </div>
        <p className="border-t border-slate-200 bg-amber-50/70 px-3 py-2 text-[12px] text-slate-700">
          Credit card, debit card or internet banking. Razorpay payments are not enabled in this
          preview.
        </p>
      </div>
    </div>
  );
}

const bundle = { id: "bundle", short: "Digital Product Selling Master Guide", price: offerPrice };

export default function Checkout() {
  const [quantities, setQuantities] = useState<Record<string, number>>({ bundle: 1 });
  const review = useRef<HTMLDialogElement>(null);
  const items = [bundle, ...extras].filter((item) => quantities[item.id] > 0);
  const total = items.reduce((sum, item) => sum + item.price * quantities[item.id], 0);
  const itemCount = items.reduce((sum, item) => sum + quantities[item.id], 0);
  function changeQuantity(id: string, delta: number) {
    setQuantities((current) => ({
      ...current,
      [id]: Math.max(id === bundle.id ? 1 : 0, (current[id] ?? 0) + delta),
    }));
  }
  useEffect(() => {
    const previous = document.title;
    document.title = "Checkout | Pro Tools Kit";
    return () => {
      document.title = previous;
    };
  }, []);

  const breakdown = (
    <dl className="grid gap-2 text-[13px] text-slate-600 tabular-nums sm:gap-3 sm:text-[14px]">
      <div className="flex justify-between gap-2">
        <dt>Total value of 20 eBooks{quantities.bundle > 1 && ` × ${quantities.bundle}`}</dt>
        <dd className="font-bold">
          <s>₹{(ebookValue * quantities.bundle).toLocaleString("en-IN")}</s>
        </dd>
      </div>
      <div className="flex justify-between gap-2">
        <dt>30 Premium Bonuses</dt>
        <dd className="font-bold text-green-700">FREE</dd>
      </div>
      <div className="flex justify-between gap-2 rounded-lg bg-green-50 px-3 py-2 font-bold text-green-800">
        <dt>
          You save<span className="sr-only"> on the main bundle</span>
        </dt>
        <dd>₹{((ebookValue - offerPrice) * quantities.bundle).toLocaleString("en-IN")}</dd>
      </div>
      {items.map(({ id, short, price }) => (
        <div key={id} className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
          <dt className="text-[13px] font-semibold text-slate-900">{short}</dt>
          <dd className="mt-1.5 flex items-center justify-between gap-2">
            <div
              role="group"
              aria-label={`Quantity for ${short}`}
              className="flex items-center gap-2"
            >
              <span className="text-xs">Qty</span>
              <div className="flex items-center rounded-lg border border-slate-200 bg-white font-bold text-green-800">
                <button
                  type="button"
                  disabled={id === bundle.id && quantities[id] === 1}
                  aria-label={`Decrease quantity of ${short}`}
                  onClick={() => changeQuantity(id, -1)}
                  className="size-9 rounded-l-lg text-lg hover:bg-green-50 disabled:cursor-not-allowed disabled:text-slate-300"
                >
                  −
                </button>
                <span className="min-w-8 border-x border-slate-200 px-1 text-center text-slate-900">
                  {quantities[id]}
                </span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${short}`}
                  onClick={() => changeQuantity(id, 1)}
                  className="size-9 rounded-r-lg text-lg hover:bg-green-50"
                >
                  +
                </button>
              </div>
            </div>
            <span className="text-right font-bold text-slate-900">
              <s className="block text-[11px] font-medium text-slate-500">
                ₹{((id === bundle.id ? ebookValue : 999) * quantities[id]).toLocaleString("en-IN")}
              </s>
              ₹{(price * quantities[id]).toLocaleString("en-IN")}
            </span>
          </dd>
        </div>
      ))}
      <div className="flex justify-between">
        <dt>Digital delivery</dt>
        <dd className="font-semibold text-green-700">Free</dd>
      </div>
      <div className="mt-1 flex items-center justify-between border-t border-dashed border-slate-300 pt-2 text-slate-950 sm:pt-4">
        <dt className="font-sans text-[17px] font-bold">
          Total <span className="ml-1 text-[11px] font-normal text-slate-500">One-time</span>
        </dt>
        <dd
          aria-live="polite"
          aria-atomic="true"
          className="font-sans text-[26px] leading-none font-extrabold tracking-tight"
        >
          ₹{total}
        </dd>
      </div>
    </dl>
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,#edf8e8,transparent_55%),linear-gradient(#fafbf6,#f5f0e8)] font-inter text-[#101f32]">
      <header className="border-b border-black/5 bg-white">
        <div className="mx-auto flex max-w-[1080px] items-center justify-between px-4 py-1.5 sm:px-6 sm:py-3">
          <a href={guideHref} aria-label="Pro Tools Kit home">
            <BrandLogo className="w-28 sm:w-36" />
          </a>
          <a
            href={guideHref}
            className="flex min-h-11 items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-green-800 sm:text-sm"
          >
            <Icon type="back" className="size-4" /> Back to bundle
          </a>
        </div>
      </header>
      <main className="mx-auto max-w-[1080px] px-3 py-3 max-md:pb-[calc(82px+env(safe-area-inset-bottom))] sm:px-6 md:py-7">
        <div className="mb-3 flex items-center justify-between gap-2 sm:mb-5">
          <h1 className="font-sans leading-tight font-extrabold tracking-tight">Checkout</h1>
          <span className="flex items-center gap-1.5 rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-[11px] font-semibold text-green-900 sm:text-[13px]">
            <Icon type="lock" className="size-4" /> Checkout preview
          </span>
        </div>
        <form
          autoComplete="off"
          onSubmit={(event) => {
            event.preventDefault();
            review.current?.showModal();
          }}
          className="grid items-start gap-3 md:grid-cols-[1.25fr_1fr] lg:gap-6"
        >
          <div className="min-w-0 rounded-[20px] border border-black/5 bg-white p-4 shadow-[0_12px_34px_-24px_#172d2640] lg:p-6">
            <fieldset className="min-w-0">
              <legend className="flex items-center gap-2 font-sans text-[17px] font-bold sm:text-[19px]">
                <span className="grid size-6 place-items-center rounded-full bg-green-100 text-[13px] text-green-800">
                  1
                </span>{" "}
                Delivery details
              </legend>
              <p className="mt-1 text-[12px] text-slate-600">
                Use sample details. Nothing is sent or saved.
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:mt-4 sm:gap-3">
                {fields.map((field) => (
                  <label
                    key={field.id}
                    className={`min-w-0 text-[12px] font-semibold sm:text-[13px] ${field.id === "email" ? "col-span-2" : ""}`}
                  >
                    {field.label}{" "}
                    <span aria-hidden="true" className="text-red-600">
                      *
                    </span>
                    <input
                      type={field.type}
                      required
                      id={`checkout-${field.id}`}
                      pattern={field.id === "email" ? undefined : ".*\\S.*"}
                      maxLength={field.id === "phone" ? 30 : 160}
                      placeholder={field.placeholder}
                      className="mt-1 block h-11 w-full min-w-0 rounded-xl border border-slate-200 bg-slate-50/60 px-2.5 text-[16px] font-normal text-slate-950 placeholder:text-[13px] placeholder:text-slate-400 focus:border-green-600 focus:ring-2 focus:ring-green-100 focus:outline-none"
                    />
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="my-4 border-t border-slate-100 sm:my-5" />
            <fieldset className="grid min-w-0 gap-3">
              <legend className="mb-3 flex w-full items-center gap-2 font-sans text-[17px] font-bold sm:text-[19px]">
                <span className="grid size-6 place-items-center rounded-full bg-green-100 text-[13px] text-green-800">
                  2
                </span>{" "}
                Add Similar Products
              </legend>
              {extras.map((item) => {
                const checked = quantities[item.id] > 0;
                const toggle = () =>
                  setQuantities((current) => ({ ...current, [item.id]: current[item.id] ? 0 : 1 }));
                return (
                  <div
                    key={item.id}
                    className={`min-w-0 rounded-2xl border p-3 transition-colors sm:p-3.5 ${checked ? "border-green-600 bg-green-50" : "border-slate-200 bg-slate-50/70 hover:border-green-400"}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <ExtraArt item={item} />
                      <label className="grid min-w-0 flex-1 cursor-pointer grid-cols-[auto_1fr] items-center gap-x-2 gap-y-1 lg:flex">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={toggle}
                          aria-labelledby={item.id + "-title"}
                          aria-describedby={item.id + "-price"}
                          className="size-[18px] shrink-0 cursor-pointer accent-green-700"
                        />
                        <strong
                          id={item.id + "-title"}
                          className="min-w-0 flex-1 font-sans text-[13px] leading-snug lg:text-[15px]"
                        >
                          Yes! Add {item.name}
                          {item.id === "database" && " – Business & Consumer Data Collection"} to my
                          order
                        </strong>
                        <span
                          id={item.id + "-price"}
                          className="col-start-2 flex shrink-0 items-center gap-2 font-sans text-[15px] font-extrabold text-green-800 lg:flex-col lg:gap-0 lg:text-[17px]"
                        >
                          <s className="text-[12px] font-semibold text-red-600">₹999</s> ₹
                          {item.price}
                        </span>
                      </label>
                    </div>
                    <p className="mt-3 rounded-xl border border-orange-200 bg-linear-to-r from-orange-50 to-amber-50 px-3 py-2 font-sans text-[13px] font-semibold text-slate-900 sm:text-[14px]">
                      <strong className="font-extrabold text-red-700">🔥 Limited Time:</strong>{" "}
                      {item.id === "products" ? (
                        <>
                          Get{" "}
                          <strong className="text-violet-800">60+ Premium Digital Products</strong>{" "}
                          <span className="text-slate-600">(Worth ₹9,900)</span>
                        </>
                      ) : (
                        <strong className="text-violet-800">Add PAN India Database Bundle</strong>
                      )}{" "}
                      for just{" "}
                      <strong className="text-[16px] font-extrabold text-green-800">
                        ₹{item.price}
                      </strong>
                      {item.id === "products" && (
                        <>
                          {" "}
                          —{" "}
                          <span className="inline-block rounded-md bg-red-700 px-1.5 py-0.5 text-[12px] font-extrabold text-white">
                            97% OFF!
                          </span>
                        </>
                      )}
                    </p>
                    <p className="mt-2 text-[12px] font-medium text-slate-700">{item.detail}</p>
                    <ul className="my-3 grid gap-x-3 gap-y-1.5 text-[12px] leading-snug text-slate-700 min-[440px]:grid-cols-2 md:max-lg:grid-cols-1">
                      {item.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-1.5">
                          <span className="mt-px grid size-4 shrink-0 place-items-center rounded-full bg-green-100 text-green-800">
                            <Icon type="check" className="size-3" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    {!checked && (
                      <p className="mb-2.5 rounded-lg bg-amber-100/80 px-2 py-2 text-center text-[12px] font-bold text-balance text-amber-950">
                        ⏳ One-Time Checkout Offer — Add It Before You Complete Your Order!
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={toggle}
                      aria-label={`${checked ? "Remove" : "Add"} ${item.name} ${checked ? "from" : "to"} order`}
                      className={`flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-2 text-[12px] font-bold transition-colors sm:text-[13px] ${checked ? "border border-green-300 bg-white text-green-800 hover:bg-green-100" : "bg-[#10243d] text-white hover:bg-[#1c385c]"}`}
                    >
                      {checked ? (
                        <>
                          <Icon type="check" className="size-4" />
                          Added · Remove from order
                        </>
                      ) : (
                        <>+ Add to my order for ₹{item.price}</>
                      )}
                    </button>
                  </div>
                );
              })}
            </fieldset>
          </div>
          <aside
            aria-labelledby="order-heading"
            className="md:sticky md:top-4 min-w-0 rounded-[20px] border border-black/5 bg-white p-4 shadow-[0_16px_40px_-24px_#102a6240] lg:p-6"
          >
            <div className="mb-3 flex items-center justify-between sm:mb-4">
              <h2 id="order-heading" className="font-sans text-[18px] font-bold tracking-tight">
                Order summary
              </h2>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            </div>
            <div className="mb-3 flex items-center gap-3 overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_top_left,#33547a,#0b192e_75%)] p-3 text-white sm:mb-5 lg:gap-5 lg:p-5">
              <div
                aria-hidden="true"
                className="relative h-[52px] w-[52px] shrink-0 lg:h-[88px] lg:w-[88px]"
              >
                {["reddit", "content-ideas", "blueprint"].map((folder, i) => (
                  <img
                    key={folder}
                    alt=""
                    width="160"
                    height="226"
                    src={`${guideHref}${folder}/en-1-160.webp`}
                    className={`absolute top-1 w-[65%] rounded-sm shadow-[0_4px_12px_#0006] ${["left-0 -rotate-12", "right-0 rotate-12", "left-[17%] -translate-y-1"][i]}`}
                  />
                ))}
              </div>
              <div className="leading-snug">
                <p className="hidden text-[10px] font-bold tracking-widest text-amber-300 md:block uppercase">
                  2026–27 edition
                </p>
                <p className="my-1 font-sans text-[13px] font-bold lg:text-[16px]">
                  20 eBooks + 30 bonuses
                </p>
                <p className="text-[11px] text-blue-100 sm:text-[12px]">English + Hinglish</p>
              </div>
            </div>
            {breakdown}
            <PaymentPreview />
            <div className="max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-10 max-md:bg-white max-md:px-3 max-md:pt-2 max-md:pb-[max(8px,env(safe-area-inset-bottom))] max-md:shadow-[0_-4px_20px_#162b4214]">
              <button
                type="submit"
                className="flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-b from-green-600 to-green-800 px-3 font-sans text-[16px] font-bold text-white shadow-[0_8px_18px_-8px_#16a34a99] transition hover:brightness-110 active:scale-[.99] md:mt-5"
              >
                Review order · ₹{total}
                <Icon type="arrow" className="size-5" />
              </button>
            </div>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-slate-600 sm:text-[12px]">
              <Icon type="lock" className="size-3.5 shrink-0" /> Preview only. No payment will be
              taken.
            </p>
            <div className="mt-3 flex justify-center gap-4 border-t border-slate-100 pt-3 text-[11px] font-medium text-green-900 sm:mt-4 sm:pt-4 sm:text-[12px]">
              {["Email delivery", "Lifetime access"].map((label) => (
                <span key={label} className="flex items-center gap-1">
                  <Icon type="check" className="size-4" />
                  {label}
                </span>
              ))}
            </div>
          </aside>
        </form>
        <dialog
          ref={review}
          aria-labelledby="review-title"
          className="m-auto w-[min(420px,94vw)] rounded-3xl bg-white p-5 text-[#101f32] shadow-2xl backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm sm:p-7"
        >
          <div
            className="mb-4 flex items-center gap-2 font-sans text-xl font-bold"
            id="review-title"
          >
            <Icon type="box" className="size-6 text-green-700" />
            Review your order
          </div>
          {breakdown}
          <p className="my-4 rounded-xl bg-green-50 p-3 text-[13px] text-green-950">
            This is a checkout preview. No order has been placed and you haven’t been charged.
          </p>
          <button
            type="button"
            onClick={() => review.current?.close()}
            className="min-h-11 w-full cursor-pointer rounded-xl bg-slate-900 font-bold text-white"
          >
            Back to checkout
          </button>
        </dialog>
      </main>
    </div>
  );
}
