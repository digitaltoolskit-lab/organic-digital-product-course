const stats = [
  ["20", "Ebooks"],
  ["2", "Languages: English + Hinglish"],
  ["1,000+", "Content ideas"],
  ["30", "Extra Premium Bonuses"],
];

export default function HeroStats() {
  return (
    <dl className="order-5 grid max-w-[600px] grid-cols-2 gap-y-2.5 rounded-[16px] border border-[#4cbb1752] bg-white/75 px-1 py-2.5 shadow-[0_8px_24px_#2e7d0e12] min-[641px]:grid-cols-[auto_auto_auto_auto] min-[641px]:justify-start min-[641px]:py-3 md:col-start-1 md:row-start-4">
      {stats.map(([value, label], index) => (
        <div
          key={label}
          className={`flex flex-col-reverse justify-end border-[#4cbb1752] px-4 py-0 md:px-3 lg:px-5 ${index === 2 ? "min-[641px]:border-l" : index ? "border-l" : ""}`}
        >
          <dt className="mt-0.5 text-[11px] leading-[1.35] text-[#4a6140]">{label}</dt>
          <dd className="text-[clamp(20px,2vw,27px)] leading-[1.1] font-extrabold text-[#2a780d]">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
