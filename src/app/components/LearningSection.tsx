import { learn } from "../../reference-data";
import BuyButton from "./BuyButton";
import IconCard from "./IconCard";

export default function LearningSection() {
  return (
    <section className="bg-sand px-2.5 pt-6 pb-1 text-center md:px-5 md:pt-14 md:pb-4">
      <span className="mb-2 inline-block md:mb-5 rounded-full border border-[#c8e6c9] bg-[#f0faf0] px-3 py-1 md:px-6 md:py-2 text-xs font-semibold tracking-[2.5px] text-[#2e7d32]">
        WHAT YOU WILL LEARN
      </span>
      <h2 className="mb-4 font-display max-md:text-[clamp(21px,6vw,26px)]! text-[26px] leading-[1.2] font-extrabold md:mb-10 md:text-[42px]">
        Everything You Learn to <em className="text-[#2e7d32]">Sell Organically</em>
      </h2>
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-2 max-md:[&_article]:min-w-0 max-md:[&_article]:rounded-[13px] max-md:[&_article]:px-2 max-md:[&_article]:pt-2.5 max-md:[&_article]:pb-3 max-md:[&_article>span]:size-[30px] max-md:[&_article>span]:mb-1.5 max-md:[&_article>span]:rounded-[10px] max-md:[&_p]:text-[12px]! max-md:[&_p]:leading-[1.36]! md:grid-cols-3 md:gap-4 lg:grid-cols-5">
        {learn.map((item) => (
          <IconCard key={item.title} item={item} />
        ))}
      </div>
      <div className="md:mt-3 max-md:[&>div]:px-1 max-md:[&>div]:py-4 max-md:[&_p]:mt-2">
        <BuyButton learning />
      </div>
    </section>
  );
}
