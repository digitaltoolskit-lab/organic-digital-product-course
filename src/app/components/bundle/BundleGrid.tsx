import { books } from "../../../reference-data";
import type { Book } from "../../types";
import BookPanel from "../BookPanel";

type BundleGridProps = {
  onOpen: (book: Book) => void;
};

export default function BundleGrid({ onOpen }: BundleGridProps) {
  return (
    <div className="mx-auto grid max-w-[1172px] gap-[18px] sm:gap-7">
      {books.map((book) => (
        <BookPanel key={book.id} book={book} onOpen={onOpen} />
      ))}
    </div>
  );
}
