export default function HeroCopy() {
  return (
    <>
      <div className="order-1 mb-[18px] ml-3 flex w-fit max-w-[calc(100%-12px)] items-center gap-2 rounded-full border border-[#4cbb1773] bg-[#4cbb171f] px-3.5 py-2 text-xs font-semibold tracking-[.07em] text-[#286d10] uppercase md:col-start-1 md:row-start-1">
        <span className="live-status-dot size-2 shrink-0 rounded-full bg-[#4cbb17]" />
        Organic-First · Ads Guides Included
      </div>

      <h1 className="order-2 mb-[18px] text-[clamp(30px,3.9vw,52px)] leading-[1.12] font-extrabold tracking-[-.02em] text-balance md:col-start-1 md:row-start-2">
        Ignore Paying for Ads to Sell Digital Products.
        <span className="relative mt-2.5 block pb-2 font-script text-[1.08em] leading-[1.25] font-normal tracking-normal text-[#2d8a0b] [-webkit-text-stroke:1px_#2a800e] after:absolute after:right-[8%] after:bottom-0 after:left-[1%] after:h-1.5 after:rounded-full after:bg-linear-to-r after:from-[#b9ec8f] after:to-[#4cbb17]">
          Start Selling Digital Products —
          <span className="rounded-lg bg-[linear-gradient(transparent_52%,#ffde59d9_52%,#ffde59d9_92%,transparent_92%)] px-[.12em] text-[#1d6e06] [-webkit-text-stroke:1.25px_#1d6e06]">
            {" "}
            Organically.
          </span>
        </span>
      </h1>

      <p className="order-3 mb-[22px] max-w-[580px] text-[clamp(13.5px,1.25vw,16.5px)] leading-[1.65] text-[#4a6140] md:col-start-1 md:row-start-3">
        Your complete library of <strong className="text-[#12300a]">20 ebooks</strong> in{" "}
        <strong className="text-[#286d10]">English + Hinglish</strong>, plus{" "}
        <strong className="text-[#286d10]">30 premium bonuses</strong>. Our main focus is{" "}
        <strong className="text-[#12300a]">100% organic selling</strong> — traffic, trust and sales
        without paying for ads. Ads guides are included only as an{" "}
        <strong className="text-[#12300a]">optional</strong> extra, for when you want to scale.
      </p>
    </>
  );
}
