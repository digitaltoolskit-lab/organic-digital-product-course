import { useState } from "react";

const coverRows = [
  [20, 2, 4, 10, 16, 15, 5, 6, 9, 3],
  [1, 17, 13, 12, 14, 11, 18, 8, 7, 19],
];

const coverImages = import.meta.glob<string>("../../../assets/fast/HD-*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});

const coverFilesByBook = [
  "../../../assets/fast/HD-16-Blueprint.webp",
  "../../../assets/fast/HD-05-Instagram.webp",
  "../../../assets/fast/HD-03-Facebook-Ads.webp",
  "../../../assets/fast/HD-06-YouTube.webp",
  "../../../assets/fast/HD-00-WhatsApp-Telegram.webp",
  "../../../assets/fast/HD-01-Email-Marketing.webp",
  "../../../assets/fast/HD-18-Sales-Funnel.webp",
  "../../../assets/fast/HD-19-Copywriting.webp",
  "../../../assets/fast/HD-02-Digital-Products.webp",
  "../../../assets/fast/HD-07-Pinterest.webp",
  "../../../assets/fast/HD-11-AI-Tools.webp",
  "../../../assets/fast/HD-13-Templates.webp",
  "../../../assets/fast/HD-14-Ebook.webp",
  "../../../assets/fast/HD-12-Online-Course.webp",
  "../../../assets/fast/HD-09-LinkedIn.webp",
  "../../../assets/fast/HD-08-Reddit.webp",
  "../../../assets/fast/HD-15-Without-Website.webp",
  "../../../assets/fast/HD-10-Automation.webp",
  "../../../assets/fast/HD-17-Scaling.webp",
  "../../../assets/fast/HD-04-Content-Ideas.webp",
] as const;

export default function CoverRows() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="group relative overflow-hidden pt-1.5 pb-[46px] text-center">
      <h2 data-reveal className="px-5 text-[clamp(18px,2.2vw,26px)] leading-tight font-bold">
        <span className="text-[#2a780d]">Every ebook you need to sell organically</span> — one
        complete system
      </h2>
      <p className="mt-1.5 text-sm text-[#4a6140]">
        Hover to pause · available in English and Hinglish
      </p>
      <button
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
        className="relative z-10 min-h-11 px-3 text-sm font-semibold text-[#356728] underline sm:sr-only sm:focus:not-sr-only"
      >
        {paused ? "Play cover rows" : "Pause cover rows"}
      </button>
      <div className="relative pt-3 sm:pt-6 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-2 before:w-10 before:bg-linear-to-r before:from-[#f3faee] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-2 after:w-10 after:bg-linear-to-l after:from-[#f3faee] sm:before:w-[90px] sm:after:w-[90px]">
        <div className="-rotate-[1deg] sm:-rotate-[2.5deg]">
          {coverRows.map((row, index) => (
            <div
              key={index}
              data-loop="" className={`flex w-max py-[9px] will-change-transform motion-safe:transform-gpu ${index ? "motion-safe:animate-[cover-scroll-right_88s_linear_infinite]" : "motion-safe:animate-[cover-scroll-left_80s_linear_infinite]"} group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]`}
              style={paused ? { animationPlayState: "paused" } : undefined}
            >
              {[0, 1].map((copy) => (
                <div key={copy} aria-hidden="true" className="flex gap-[18px] pr-[18px]">
                  {row.map((id) => (
                    <img
                      key={id}
                      src={coverImages[coverFilesByBook[id - 1]]}
                      alt=""
                      width="360"
                      height="508"
                      loading="lazy"
                      fetchPriority="low"
                      decoding="async"
                      draggable="false"
                      className="aspect-[5/7] w-[108px] flex-none rounded-[6px] bg-white object-contain shadow-[0_12px_24px_#152c4b55] sm:w-[144px]"
                    />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
