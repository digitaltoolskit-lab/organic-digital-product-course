import { learn } from "../../reference-data";
import BuyButton from "./BuyButton";
import IconCard from "./IconCard";

export default function LearningSection() {
  return (
    <section className="bg-sand px-4 pt-10 pb-3 text-center md:px-5 md:pt-14 md:pb-4">
      <span className="mb-5 inline-block rounded-full border border-[#c8e6c9] bg-[#f0faf0] px-6 py-2 text-xs font-semibold tracking-[2.5px] text-[#2e7d32]">
        WHAT YOU WILL LEARN
      </span>
      <h2 className="mb-7 font-display text-[26px] leading-[1.2] font-extrabold md:mb-10 md:text-[42px]">
        Everything You Learn to <em className="text-[#2e7d32]">Sell Organically</em>
      </h2>
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
        {learn.map((item) => (
          <IconCard key={item.title} item={item} />
        ))}
      </div>
      <div className="mt-3 md:mt-3">
        <BuyButton learning />
      </div>
    </section>
  );
}
