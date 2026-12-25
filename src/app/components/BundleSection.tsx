import type { Book } from "../types";
import BundleGrid from "./bundle/BundleGrid";
import BundleHeader from "./bundle/BundleHeader";

export default function BundleSection({ onOpen }: { onOpen: (book: Book) => void }) {
  return (
    <section
      id="bundle"
      className="scroll-mt-4 bg-linear-to-b from-[#f5f7fb] to-white px-3 pt-14 pb-16 font-inter sm:px-5 sm:pt-[88px] sm:pb-24"
    >
      <BundleHeader />
      <BundleGrid onOpen={onOpen} />
    </section>
  );
}
