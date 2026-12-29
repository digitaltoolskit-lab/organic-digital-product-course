const challenges = [
  ["😩", "We post every day, even with AI", "Plenty of likes. No calls or DMs."],
  ["🤷", "Our job is just to post", "Customers need a clear next step."],
  ["🏠", "We just started from home", "No customers yet and no ad budget."],
  ["📱", "We want to get on social media", "What should our shop post first?"],
  ["💸", "We pay Meta for every sale", "When we pause ads, sales dry up."],
  ["🧭", "We only use one or two platforms", "We miss buyers on Google and Pinterest."],
];

const approaches = [
  {
    title: "Paid Ads Only",
    icon: "💸",
    points: [
      "Pay for reach",
      "Traffic drops when ads stop",
      "The cost per sale can rise",
      "Cold sales need follow-up",
      "Compete for ad space",
    ],
  },
  {
    title: "Organic Sales Generation",
    icon: "🌱",
    points: [
      "Invest time and skill",
      "Posts can work for months",
      "No fee per click",
      "Build trust before the first call",
      "Reach buyers on 12+ free platforms",
    ],
  },
];

export default function MarketingSection() {
  return (
    <section
      aria-labelledby="marketing-title"
      className="bg-sand px-3 pt-7 text-slate-950 sm:px-6 sm:pt-10"
    >
      <div className="mx-auto max-w-[960px]">
        <header className="mb-4 text-center sm:mb-6">
          <span className="inline-block rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[10px] font-bold tracking-[.16em] text-amber-900 uppercase">
            Sound familiar?
          </span>
          <h2
            id="marketing-title"
            className="mt-2 text-balance leading-[1.15] font-extrabold tracking-tight text-[#102414]"
          >
            Posting Is Not Marketing —{" "}
            <span className="inline-block bg-linear-to-r from-[#b97c00] to-[#268514] bg-clip-text text-transparent">
              Sales Are.
            </span>
          </h2>
          <p className="mx-auto mt-2 max-w-[560px] text-[12px] text-balance text-slate-600 sm:text-[15px]">
            Most business owners are stuck in at least one of these situations and still wonder why
            the phone doesn’t ring.
          </p>
        </header>
        <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
          {challenges.map(([icon, title, detail]) => (
            <article
              key={title}
              className="rounded-2xl border border-[#e9deca] bg-white p-2.5 shadow-[0_9px_22px_-16px_#54310d66] sm:p-3.5"
            >
              <div
                aria-hidden="true"
                className="mb-1 flex items-center justify-between leading-none sm:text-lg"
              >
                {icon}
                <span className="grid size-4 place-items-center rounded-full bg-red-50 text-[13px] text-red-600">
                  ×
                </span>
              </div>
              <p className="text-[12px] leading-snug font-bold sm:text-[15px]">“{title}”</p>
              <p className="mt-1 text-[11.5px] leading-snug text-slate-600 sm:text-[13px]">
                {detail}
              </p>
            </article>
          ))}
        </div>
        <div data-reveal className="relative mt-5 grid grid-cols-2 gap-2 sm:mt-7 sm:gap-16">
          {approaches.map(({ title, icon, points }, index) => (
            <div
              key={title}
              className={`grid row-span-6 grid-rows-subgrid gap-y-0 rounded-2xl border px-2 py-3 sm:px-5 sm:py-4 ${index ? "border-[#a7ad48] bg-linear-to-br from-[#0a1307] to-[#18220d] text-white shadow-lg" : "border-red-200 bg-white text-slate-700"}`}
            >
              <p
                className={`pb-2 text-[12px] leading-tight font-extrabold sm:text-[17px] ${index ? "text-[#e5ed79]" : "text-red-700"}`}
              >
                <span aria-hidden="true">{icon}</span> {title}
              </p>
              {points.map((point) => (
                <div
                  key={point}
                  className={`flex items-start gap-1 py-1 text-[11.5px] leading-snug not-last:border-b not-last:border-dashed sm:gap-2 sm:py-1.5 sm:text-[13px] ${index ? "border-white/15 font-medium" : "border-slate-200"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`mt-px grid size-3.5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${index ? "bg-[#d6ec6d] text-green-950" : "bg-red-50 text-red-600"}`}
                  >
                    {index ? "✓" : "×"}
                  </span>
                  {point}
                </div>
              ))}
            </div>
          ))}
          <span className="absolute top-0 left-1/2 grid size-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-linear-to-br from-[#b38708] to-green-700 text-[10px] font-extrabold text-white shadow-md sm:top-1/2 sm:size-10 sm:text-[13px]">
            VS
          </span>
        </div>
        <p
          data-reveal
          className="mx-auto mt-4 max-w-[780px] rounded-2xl border border-dashed border-amber-400 bg-white px-4 py-3 text-center text-[12px] leading-relaxed text-balance sm:mt-6 sm:text-[14px]"
        >
          Har sale ke liye <strong className="text-green-700">Meta Ads</strong> par paise kharch
          karna zaroori nahi hai. Is bundle mein step-by-step seekho ki{" "}
          <strong className="text-green-700">organic content</strong> se customers ka trust kaise
          jeetein aur enquiries kaise laayein.
        </p>
      </div>
    </section>
  );
}
