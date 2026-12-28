import { useState } from "react";
import { books } from "../../../reference-data";
import type { Book } from "../../types";
import BookPanel from "../BookPanel";

type BundleGridProps = {
  onOpen: (book: Book) => void;
};

export default function BundleGrid({ onOpen }: BundleGridProps) {
  const [showAll, setShowAll] = useState(false);
  const visibleBooks = showAll ? books : books.slice(0, 10);

  return (
    <div className="mx-auto max-w-[1172px]">
      <div data-book-grid className="grid gap-[18px] sm:gap-7">
        {visibleBooks.map((book) => (
          <BookPanel key={book.id} book={book} onOpen={onOpen} />
        ))}
      </div>

      <div className="relative mt-7 flex justify-center sm:mt-10">
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-0 h-px w-[calc(50%-140px)] bg-gradient-to-r from-transparent via-[#dfe6ef] to-[#dfe6ef]"
        />
        <div
          aria-hidden="true"
          className="absolute top-1/2 right-0 h-px w-[calc(50%-140px)] bg-gradient-to-l from-transparent via-[#dfe6ef] to-[#dfe6ef]"
        />
        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          aria-expanded={showAll}
          className="group relative inline-flex min-h-14 cursor-pointer items-center gap-3 rounded-full border border-[#d9e2ed] bg-white px-5 py-3 font-sans text-[14px] font-bold text-navy shadow-[0_14px_35px_-18px_#0b152482] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#f0b87b] hover:shadow-[0_18px_38px_-16px_#c651084f] sm:min-h-16 sm:px-7 sm:text-[15px]"
        >
          <span className="grid size-8 place-items-center rounded-full bg-[#fff1e4] text-[#c65108] transition-transform duration-300 group-hover:scale-105">
            {showAll ? (
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="m18 15-6-6-6 6" />
              </svg>
            ) : (
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="m6 9 6 6 6-6" />
              </svg>
            )}
          </span>
          <span>
            {showAll ? "Show 10 products" : "View products 11–20"}
          </span>
          {!showAll && (
            <span className="rounded-full bg-navy px-2.5 py-1 text-[12px] text-white">
              +10
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
