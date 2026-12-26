import { useEffect, useState } from "react";
import { checkoutHref } from "../../Checkout";
import { previewImage, price } from "../utils";

export default function StickyBuyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let printing = false;
    const update = () =>
      setVisible(
        !printing &&
          window.scrollY > 500 &&
          window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 40,
      );
    const printer = document.getElementById("order-printer");
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            printing = entry.isIntersecting;
            update();
          })
        : null;
    if (printer) observer?.observe(printer);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside
      aria-label="Buy now bar"
      inert={!visible}
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 px-2 pb-[max(5px,env(safe-area-inset-bottom))] motion-safe:transition-[translate,opacity] motion-safe:duration-300 motion-safe:ease-out sm:px-3 sm:pb-2 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="pointer-events-auto mx-auto flex max-w-[820px] flex-row items-center justify-between gap-1.5 rounded-[12px] border border-orange-400/45 bg-linear-to-b from-[#141414] to-[#0b0b0b] p-1.5 text-left text-white shadow-[0_-5px_20px_#0005] sm:max-w-[760px] sm:gap-3 sm:rounded-[15px] sm:p-2">
        <div
          className="relative mx-1 hidden h-11 w-12 shrink-0 min-[360px]:max-sm:block"
          aria-hidden="true"
        >
          {["content-ideas", "reddit", "blueprint"].map((folder, i) => (
            <img
              key={folder}
              src={previewImage(folder, "en", 1, 160)}
              alt=""
              width="30"
              height="42"
              loading="lazy"
              className={`absolute bottom-0 rounded-[3px] ring-1 ring-white/30 shadow-md ${["left-0 -rotate-12", "right-0 rotate-12", "left-[9px] -translate-y-0.5"][i]}`}
            />
          ))}
        </div>
        <div className="min-w-0 flex-1 text-[10px] leading-[1.18] font-bold sm:text-[12px] sm:leading-[1.3]">
          <p className="pl-1 leading-tight sm:hidden">
            <strong className="block text-[14px] font-extrabold">20 eBooks</strong>
            <span className="block text-[11px] text-amber-300">+ 30 Free Bonuses</span>
            <span className="mt-0.5 block font-medium text-slate-200">English + Hinglish</span>
          </p>
          <p className="hidden sm:block">
            🌱 Sell organically · 20 eBooks{" "}
            <b className="font-extrabold text-orange-300">(English + Hinglish)</b> + 30 Premium
            Bonuses
          </p>
          <p className="mt-0.5 hidden text-[10px] font-normal text-slate-300 sm:block">
            One-time {price} · Lifetime access
          </p>
        </div>
        <a
          href={checkoutHref}
          className="relative flex min-h-[50px] w-[145px] shrink-0 flex-col justify-center rounded-[11px] bg-linear-to-b from-[#ffa53d] to-[#f27507] px-2 py-1.5 text-center text-[10.5px] leading-[1.05] font-extrabold text-[#1a0b00] shadow-[0_8px_20px_-8px_#ff8a1fe6] transition-transform hover:-translate-y-0.5 focus-visible:outline-white sm:min-h-[52px] sm:w-[320px] sm:px-3 sm:py-2 sm:text-[13px]"
        >
          <span className="absolute -top-2 right-2 hidden rounded-full border border-amber-500 bg-amber-200 px-1.5 py-px text-[9px] tracking-wide uppercase sm:block">
            ⚡ Instant access
          </span>
          <span className="flex items-center justify-center gap-1 text-[15px] tracking-tight sm:hidden">
            Buy Now {price}
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </span>
          <span className="mt-1 text-[10px] font-semibold sm:hidden">Lifetime access</span>
          <span className="hidden sm:inline">
            🎁 Gift Yourself an Organic Digital Product Business
          </span>
          <span className="mt-0.5 hidden sm:inline sm:text-[11px]">Only {price} →</span>
        </a>
      </div>
    </aside>
  );
}
