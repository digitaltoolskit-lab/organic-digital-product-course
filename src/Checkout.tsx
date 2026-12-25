import { useEffect, useState, type FormEvent } from "react";
import BrandLogo from "./BrandLogo";
import GuideCover from "./GuideCover";

export const checkoutPath = "/checkout";
export const checkoutHref = `${import.meta.env.BASE_URL}checkout`;
export const guideHref = import.meta.env.BASE_URL;
export const offerPrice = 199;
const amount = `₹${offerPrice.toFixed(2)}`;
const fields = [
  { id: "name", label: "Full name", type: "text", placeholder: "e.g. Alex Sharma", required: true },
  {
    id: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
    required: true,
  },
  { id: "phone", label: "Phone number", type: "tel", placeholder: "+91", required: false },
] as const;
const includes = [
  "20 practical ebooks",
  "30 premium bonuses",
  "English + Hinglish editions",
] as const;

function Icon({
  type,
  className = "size-5",
}: {
  type: "lock" | "arrow" | "back" | "check" | "box" | "chevron" | "tag";
  className?: string;
}) {
  const paths = {
    lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 5v2",
    arrow: "M4 12h15m-6-6 6 6-6 6",
    back: "M20 12H5m6-6-6 6 6 6",
    check: "m5 12 4 4L19 6",
    box: "m3 7 9-4 9 4v10l-9 4-9-4zm0 0 9 4 9-4m-9 4v10",
    chevron: "m6 9 6 6 6-6",
    tag: "M20 13l-7 7-9-9V4h7zm-12-5h.01",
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

function OrderSummary() {
  return (
    <aside
      aria-labelledby="order-heading"
      className="isolate overflow-hidden rounded-3xl border border-[#24416d] bg-[#091b35] p-5 text-white shadow-[0_22px_55px_-18px_#102a6255] sm:p-7"
    >
      <div className="flex items-center justify-between gap-2">
        <h2 id="order-heading" className="text-xl font-semibold tracking-tight">
          Order summary
        </h2>
        <span className="rounded-full border border-[#eac67655] bg-[#eac67612] px-2.5 py-1 text-xs font-semibold text-[#ffe3a4]">
          01 / BUNDLE
        </span>
      </div>
      <div className="relative isolate mt-5 flex min-h-48 items-center gap-4 overflow-hidden rounded-2xl border border-[#466ca7] bg-[radial-gradient(ellipse_at_95%_0%,#2959a3,#132e54_75%)] px-4 py-5 sm:px-5">
        <svg
          viewBox="0 0 250 180"
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 -z-1 w-56 text-blue-200/20"
        >
          <path d="M7 179 99 117l34 7 96-94M129 39h91v90" fill="none" stroke="currentColor" />
          <circle cx="196" cy="70" r="68" fill="none" stroke="currentColor" />
          <circle cx="196" cy="70" r="84" fill="none" stroke="currentColor" />
        </svg>
        <GuideCover
          title="The A to Z Blueprint"
          number={1}
          className="w-[68px] shrink-0 -rotate-6 text-[8px] shadow-[0_12px_25px_#010916aa] sm:w-[84px] sm:text-[10px]"
        />
        <div className="min-w-0">
          <p className="mb-1.5 text-xs font-bold tracking-[.14em] text-[#ffe3a4] uppercase">
            2026–27 edition
          </p>
          <p className="text-lg leading-[1.25] font-semibold tracking-tight sm:text-[22px]">
            Digital Product Selling Master Guide
          </p>
          <p className="mt-2 text-sm text-blue-100">Complete digital bundle</p>
        </div>
      </div>
      <ul className="my-5 grid gap-2.5 text-sm text-blue-50">
        {includes.map((label) => (
          <li key={label} className="flex items-center gap-2.5">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#234981] text-[#dceaff]">
              <Icon type="check" className="size-3.5" />
            </span>
            {label}
          </li>
        ))}
      </ul>
      <dl className="space-y-2.5 border-t border-[#395275] pt-4 text-sm text-blue-100">
        <div className="flex justify-between gap-2">
          <dt>Bundle subtotal</dt>
          <dd>{amount}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt>Delivery</dt>
          <dd>Digital · no shipping</dd>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-[#395275] pt-3.5">
          <dt className="font-semibold text-white">
            Order total{" "}
            <span className="mt-0.5 block text-sm font-normal text-blue-100">One-time payment</span>
          </dt>
          <dd className="text-[30px] leading-tight font-bold tracking-tight text-[#ffe3a4]">
            {amount}
          </dd>
        </div>
      </dl>
    </aside>
  );
}

export default function Checkout() {
  const [reviewed, setReviewed] = useState(false);
  useEffect(() => {
    const previous = document.title;
    document.title = "Checkout | Pro Tools Kit";
    return () => {
      document.title = previous;
    };
  }, []);

  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewed(true);
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,#e6eeff,transparent_60%),linear-gradient(#f7faff,#f2f6fd)] font-inter text-[#0d2243]">
      <header className="border-b border-[#dbe5f3] bg-white">
        <div className="mx-auto flex min-h-[74px] max-w-[1180px] items-center justify-between gap-4 px-4 sm:px-8">
          <a
            href={guideHref}
            aria-label="Pro Tools Kit home"
            className="flex min-h-11 items-center rounded-md"
          >
            <BrandLogo className="h-auto w-[124px] sm:w-[148px]" />
          </a>
          <span className="flex items-center gap-2 rounded-full border border-[#dbe6f9] bg-[#f2f7ff] px-3 py-2 text-xs font-semibold text-[#174286] sm:text-sm">
            <Icon type="lock" className="size-4 shrink-0" />
            Checkout preview
          </span>
        </div>
      </header>
      <main className="mx-auto max-w-[1180px] px-4 pt-4 pb-10 sm:px-8 sm:pt-6 sm:pb-14">
        <a
          href={guideHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold text-[#204879] hover:underline"
        >
          <Icon type="back" className="size-4" />
          Back to the guide
        </a>
        <div className="mt-3 mb-6 sm:mt-4 sm:mb-8">
          <p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[.18em] text-[#234e91] uppercase">
            <span className="h-px w-6 bg-[#b07815]" />
            Pro Tools Kit
          </p>
          <h1 className="font-sans text-[clamp(34px,5vw,56px)] leading-[1.06] font-bold tracking-[-.05em]">
            Checkout
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#476181] sm:text-base">
            Review your digital bundle and delivery details.
          </p>
        </div>
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-7">
          <div className="rounded-3xl border border-[#dce6f3] bg-white p-5 shadow-[0_16px_44px_-26px_#17346b55] sm:p-7">
            <div className="mb-5 flex items-start gap-3.5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e8f0ff] text-sm font-bold text-[#174a99]">
                01
              </span>
              <div>
                <h2 className="text-xl font-bold tracking-tight">Delivery details</h2>
                <p className="mt-1 text-sm leading-relaxed text-[#476181]">
                  This is a digital bundle. No shipping address needed.
                </p>
              </div>
            </div>
            <form
              onSubmit={review}
              onChange={() => setReviewed(false)}
              autoComplete="off"
              className="grid gap-4"
            >
              {fields.map(({ id, label, type, placeholder, required }) => (
                <div key={id}>
                  <label htmlFor={`checkout-${id}`} className="mb-1.5 block text-sm font-semibold">
                    {label}
                    {!required && <span className="ml-2 font-normal text-[#526884]">Optional</span>}
                  </label>
                  <input
                    id={`checkout-${id}`}
                    type={type}
                    placeholder={placeholder}
                    required={required}
                    maxLength={type === "tel" ? 30 : 160}
                    className="min-h-[50px] w-full rounded-xl border border-[#cfdced] bg-[#f8faff] px-3.5 py-2.5 text-base text-[#0d2243] placeholder:text-[#59728f] focus:border-[#205bea] focus-visible:outline-[#205bea]"
                  />
                </div>
              ))}
              <div className="mt-1 flex items-start gap-3 rounded-xl border border-[#e0e9f7] bg-[#f1f6ff] p-3.5 text-sm leading-relaxed text-[#365574]">
                <Icon type="box" className="mt-0.5 size-[18px] shrink-0 text-[#2555a0]" />
                <p>
                  <strong className="text-[#173b6d]">Preview only.</strong> Use sample details. No
                  information is sent or saved, and this page does not take payments.
                </p>
              </div>
              <button
                type="submit"
                className="flex min-h-[54px] cursor-pointer items-center justify-between gap-3 rounded-xl bg-linear-to-r from-[#1646b3] to-[#194fd0] px-4 py-3 text-left font-semibold text-white shadow-[0_8px_20px_#174acb30] transition-colors hover:from-[#10368d] hover:to-[#153eaa] focus-visible:outline-[#174acb]"
              >
                <span>Review order</span>
                <span className="flex items-center gap-2">
                  <span>{amount}</span>
                  <Icon type="arrow" />
                </span>
              </button>
              <div role="status">
                {reviewed && (
                  <p className="flex items-start gap-2 rounded-xl border border-[#bcd6f6] bg-[#edf5ff] p-3.5 text-sm text-[#173b6d]">
                    <Icon type="check" className="size-[18px] shrink-0" />
                    Review complete. No order was placed and you haven’t been charged.
                  </p>
                )}
              </div>
            </form>
            <details className="group border-t border-[#e3ebf7] text-sm text-[#365574]">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 rounded-sm font-semibold text-[#234a83] [&::-webkit-details-marker]:hidden">
                <span className="flex items-center gap-2">
                  <Icon type="tag" className="size-4" />
                  Have a promo code?
                </span>
                <Icon type="chevron" className="size-4 group-open:rotate-180" />
              </summary>
              <p className="pb-2">Promo codes aren’t enabled in this checkout preview.</p>
            </details>
          </div>
          <OrderSummary />
        </div>
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#dbe5f3] pt-4 text-sm text-[#526884]">
          <span className="font-semibold text-[#264970]">Pro Tools Kit</span>
          <span>Digital Product Selling Master Guide</span>
        </footer>
      </main>
    </div>
  );
}
