import { useLayoutEffect, useState } from "react";
import useLandingMotion from "./useLandingMotion";
import { checkoutPath } from "../Checkout";
import Checkout from "../Checkout";
import type { Book } from "./types";
import BonusesSection from "./components/BonusesSection";
import BundleSection from "./components/BundleSection";
import FAQSection from "./components/FAQSection";
import FinalCTASection from "./components/FinalCTASection";
import FooterSection, { BlogPreview } from "./components/FooterSection";
import ForWhoSection from "./components/ForWhoSection";
import HeroSection from "./components/HeroSection";
import LearningSection from "./components/LearningSection";
import ProfitCalculator from "./components/ProfitCalculator";
import ReaderDialog from "./components/ReaderDialog";
import ReceiptSection from "./components/ReceiptSection";
import StickyBuyBar from "./components/StickyBuyBar";

function LandingPage() {
  const [book, setBook] = useState<Book | null>(null);
  // The browser can resolve an incoming fragment before React mounts the bundle.
  useLayoutEffect(() => {
    if (window.location.hash === "#bundle" && window.scrollY === 0) {
      document.getElementById("bundle")?.scrollIntoView({ behavior: "instant" });
    }
  }, []);
  useLandingMotion();

  return (
    <>
      <main>
        {/* Reorder these sections to change the landing-page flow. */}
        <HeroSection />
        <FinalCTASection />
        <LearningSection />
        <ProfitCalculator />
        <BundleSection onOpen={setBook} />
        <FinalCTASection />
        <BonusesSection />
        <FinalCTASection />
        <ForWhoSection />
        <ReceiptSection />
        <FAQSection />
        <BlogPreview base={import.meta.env.BASE_URL} />
      </main>
      <FooterSection base={import.meta.env.BASE_URL} />
      <StickyBuyBar />
      {book && <ReaderDialog key={book.id} book={book} onClose={() => setBook(null)} />}
    </>
  );
}

export default function App() {
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const path = window.location.pathname.replace(basePath, "").replace(/\/+$/, "") || "/";
  return path === checkoutPath ? <Checkout /> : <LandingPage />;
}
