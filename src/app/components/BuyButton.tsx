import { checkoutHref, offerPrice } from "../../Checkout";

const price = `₹${offerPrice}`;

export default function BuyButton({ learning = false }: { learning?: boolean }) {
  return (
    <div data-reveal className="px-3.5 pt-5 pb-6 text-center sm:px-4 sm:pt-6 sm:pb-7">
      <a
        href={checkoutHref}
        className="purchase-wave [--wave-color:#16a34a] relative mx-auto flex w-full max-w-[420px] flex-col items-center gap-0.5 rounded-[50px] border-2 border-green-300 bg-[linear-gradient(135deg,#218148,#15773b_55%,#12642f)] px-4 py-2.5 text-white shadow-[0_10px_24px_#16a34a50] transition-transform hover:-translate-y-0.5 focus-visible:outline-green-800 sm:max-w-[470px] sm:px-8 sm:py-3"
      >
        <span className="text-base leading-tight font-extrabold sm:text-[18px]">
          {learning ? "🔥 Get Instant Access Now at" : "🔥 Buy Now at"}{" "}
          <strong className="text-[19px] text-yellow-200 sm:text-[22px]">{price}</strong>
        </span>
        <span className="text-xs font-medium text-green-50 sm:text-sm">
          🌱 Organic selling system · 20 eBooks + 30 Bonuses
        </span>
      </a>
      <p className="mt-3 text-sm font-medium text-slate-600">
        Checkout preview • One-time price • {learning ? "English + Hinglish" : "Digital bundle"}
      </p>
    </div>
  );
}
