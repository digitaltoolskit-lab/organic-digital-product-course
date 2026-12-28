import { audience } from "../../reference-data";
import BuyButton from "./BuyButton";
import IconCard from "./IconCard";

export default function ForWhoSection() {
  return (
    <section className="bundle-audience bg-sand px-2.5 pt-6 text-center md:px-4 md:pt-12">
      <span className="inline-block rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs md:px-5 md:py-2 font-bold tracking-[.16em] text-green-800 uppercase">
        Made for you
      </span>
      <h2 className="mt-2 md:mt-4 font-display text-[28px] font-extrabold sm:text-[42px]">
        Who Is This Bundle <em className="text-[#2e7d32]">For?</em>
      </h2>
      <p className="mx-auto mt-1.5 mb-4 md:mt-2 md:mb-8 max-w-[680px] text-sm text-slate-700 sm:text-base">
        If you see yourself in <b>even one</b> of these, this bundle was built for you — learn to
        sell digital products <b>organically</b>, step by step from zero, in{" "}
        <b>English + Hinglish</b>.
      </p>
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-2 md:gap-3 lg:grid-cols-4 lg:gap-4">
        {audience.map((item) => (
          <IconCard key={item.title} item={item} named />
        ))}
      </div>
      <div
        data-reveal
        className="mx-auto mt-3 md:mt-8 flex max-w-[900px] flex-col gap-1.5 rounded-[14px] md:rounded-[18px] border border-dashed border-red-300 bg-white px-3 py-2.5 md:py-5 text-left text-sm leading-[21px] md:flex-row md:items-center md:gap-5 md:px-[26px]"
      >
        <h3 className="flex shrink-0 items-center gap-1.5 font-bold text-[#c62828]">
          <svg
            aria-hidden="true"
            className="size-4 text-rose-500"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="8" cy="8" r="6.5" />
            <path d="m3.4 3.4 9.2 9.2" />
          </svg>
          Not for you if…
        </h3>
        <ul className="grid gap-1.5 md:gap-2">
          {[
            "You want overnight money without doing any work",
            "You won't spend 30–60 minutes a day applying what you learn",
            "You only want paid ads (our main focus is organic growth)",
          ].map((reason) => (
            <li key={reason} className="flex items-start gap-1.5">
              <svg
                aria-hidden="true"
                className="mt-[1.5px] size-3.5 md:size-[18px] shrink-0"
                viewBox="0 0 18 18"
              >
                <circle cx="9" cy="9" r="9" fill="#ef6c6c" />
                <path d="m6 6 6 6m0-6-6 6" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              {reason}
            </li>
          ))}
        </ul>
      </div>
      <BuyButton />
    </section>
  );
}
