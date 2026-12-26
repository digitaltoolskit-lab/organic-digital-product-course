import { useState } from "react";
import useLandingMotion from "./useLandingMotion";
import { checkoutPath } from "../Checkout";
import Checkout from "../Checkout";
import type { Book } from "./types";
import BonusesSection from "./components/BonusesSection";
import BundleSection from "./components/BundleSection";
import FAQSection from "./components/FAQSection";
import FinalCTASection from "./components/FinalCTASection";
import FooterSection from "./components/FooterSection";
import ForWhoSection from "./components/ForWhoSection";
import HeroSection from "./components/HeroSection";
import MarketingSection from "./components/MarketingSection";
import LearningSection from "./components/LearningSection";
import ProfitCalculator from "./components/ProfitCalculator";
import ReaderDialog from "./components/ReaderDialog";
import ReceiptSection from "./components/ReceiptSection";
import StickyBuyBar from "./components/StickyBuyBar";

function LandingPage() {
  const [book, setBook] = useState<Book | null>(null);
  useLandingMotion(book !== null);

  return (
    <>
      <main>
        {/* Reorder these sections to change the landing-page flow. */}
        <HeroSection />
        <FinalCTASection />
        <MarketingSection />
        <LearningSection />
        <ProfitCalculator />
        <BundleSection onOpen={setBook} />
        <FinalCTASection />
        <BonusesSection />
        <FinalCTASection />
        <ForWhoSection />
        <ReceiptSection />
        <FAQSection />
      </main>
      <FooterSection />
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
