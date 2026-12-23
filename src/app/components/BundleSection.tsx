import { books } from '../../reference-data'
import type { Book } from '../types'
import BookPanel from './BookPanel'

export default function BundleSection({ onOpen }: { onOpen: (book: Book) => void }) {
  return <section id="bundle" className="scroll-mt-4 bg-linear-to-b from-[#f5f7fb] to-white px-3 pt-14 pb-16 font-inter sm:px-5 sm:pt-[88px] sm:pb-24">
    <div className="mx-auto mb-[30px] max-w-[820px] text-center sm:mb-[46px]">
      <span className="mb-[18px] inline-block rounded-full border border-[#ffd3aa] bg-[#fff1e4] px-3.5 py-1.5 font-sans text-xs font-semibold tracking-[1.75px] text-[#a6390a] uppercase">20 E-books · English + Hinglish</span>
      <h2 className="mb-3.5 font-sans text-[27px] leading-[1.2] font-extrabold tracking-[-.02em] text-navy sm:text-[34px] lg:text-[44px]">Everything Inside the Bundle — <span className="text-[#c65108]">20 E-books to Sell Organically</span></h2>
      <p className="text-[15px] leading-relaxed text-slate-600 sm:text-[17.5px]">From your <strong className="text-slate-900">first product idea</strong> to <strong className="text-slate-900">consistent organic sales</strong>. Open any guide to preview its topics.</p>
    </div>
    <div className="mx-auto grid max-w-[1172px] gap-[18px] sm:gap-7">{books.map(book => <BookPanel key={book.id} book={book} onOpen={onOpen} />)}</div>
  </section>
}
