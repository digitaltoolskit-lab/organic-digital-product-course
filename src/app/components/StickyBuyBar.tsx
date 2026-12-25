import { useEffect, useState } from "react";
import { checkoutHref } from "../../Checkout";
import { price } from "../utils";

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
        <div className="min-w-0 flex-1 text-[10px] leading-[1.18] font-bold sm:text-[12px] sm:leading-[1.3]">
          <p className="sm:hidden">
            🌱 Sell organically · 20 eBooks
            <br />
            <b className="text-orange-300">(English + Hinglish)</b> · 30 Bonuses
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
          <span className="sm:hidden">
            🎁 Gift Yourself
            <br />
            Organic Business
          </span>
          <span className="hidden sm:inline">
            🎁 Gift Yourself an Organic Digital Product Business
          </span>
          <span className="mt-0.5 text-[9px] sm:text-[11px]">Only {price} →</span>
        </a>
      </div>
    </aside>
  );
}
