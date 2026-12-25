const stats = [
  ["20", "Ebooks"],
  ["2", "Languages: English + Hinglish"],
  ["1,000+", "Content ideas"],
  ["30", "Extra Premium Bonuses"],
];

export default function HeroStats() {
  return (
    <dl className="order-5 grid max-w-[600px] grid-cols-2 gap-y-3.5 rounded-[18px] border border-[#4cbb1752] bg-white/75 px-1 py-3.5 shadow-[0_10px_30px_#2e7d0e1a] min-[641px]:grid-cols-[auto_auto_auto_auto] min-[641px]:justify-start min-[641px]:py-4 md:col-start-1 md:row-start-4">
      {stats.map(([value, label], index) => (
        <div
          key={label}
          className={`flex flex-col-reverse justify-end border-[#4cbb1752] px-5 py-0.5 md:px-3 lg:px-5 ${index === 2 ? "min-[641px]:border-l" : index ? "border-l" : ""}`}
        >
          <dt className="mt-0.5 text-xs leading-snug text-[#4a6140]">{label}</dt>
          <dd className="text-[clamp(22px,2.3vw,29px)] leading-[1.15] font-extrabold text-[#2a780d]">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
