import LeadDemo from "./hero/LeadDemo";
import BuyButton from "./BuyButton";
import CoverRows from "./hero/CoverRows";
import HeroCopy from "./hero/HeroCopy";
import HeroStats from "./hero/HeroStats";
import SalesVideo from "./hero/SalesVideo";
import OrganicResults from "./hero/OrganicResults";

export default function HeroSection() {
  return (
    <section
      aria-label="Digital Product Selling Master Guide"
      className="relative isolate overflow-hidden bg-[radial-gradient(900px_560px_at_85%_6%,#a0e4782e,transparent_62%),radial-gradient(700px_480px_at_6%_94%,#a0e47821,transparent_60%),linear-gradient(180deg,#fbfef9,#f5fbf0_55%,#fafdf7)] leading-[1.55] text-[#12300a] before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:bg-[linear-gradient(#4cbb1715_1px,transparent_1px),linear-gradient(90deg,#4cbb1715_1px,transparent_1px)] before:bg-size-[56px_56px] before:mask-[radial-gradient(ellipse_at_50%_28%,black_25%,transparent_72%)]"
    >
      <div className="bg-[#4cbb17] px-2 py-[11px] text-center text-[clamp(7.5px,2.2vw,10px)] font-bold tracking-[.04em] whitespace-nowrap text-[#12300a] uppercase sm:px-4 sm:text-[13px] sm:tracking-[.17em]">
        ✦  Latest Edition 2026–27 · Organic Sales Generation ✦
      </div>

      <div className="mx-auto flex max-w-[1240px] flex-col px-[18px] pt-7 pb-2.5 md:grid md:grid-cols-[1.04fr_.96fr] md:gap-x-6 md:px-6 md:pt-9 md:pb-6 min-[1061px]:pt-[54px]">
        <HeroCopy />
        <SalesVideo />
        <HeroStats />
      </div>

      <BuyButton />
      <CoverRows />
      <OrganicResults />
      <LeadDemo />
    </section>
  );
}
