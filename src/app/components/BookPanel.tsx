import GuideCover from "../../GuideCover";
import { previewImage, num } from "../utils";
import type { Book } from "../types";

export default function BookPanel({ book, onOpen }: { book: Book; onOpen: (book: Book) => void }) {
  const { previewFolder } = book;
  return (
    <article className="group grid gap-[18px] rounded-[22px] border border-[#e7ecf3] bg-white p-3.5 pb-5 shadow-[0_30px_60px_-40px_#0f172a59] sm:gap-[30px] sm:rounded-[28px] sm:p-[30px] lg:grid-cols-[minmax(0,.82fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:p-11 lg:even:grid-cols-[minmax(0,1fr)_minmax(0,.82fr)]">
      <div className="relative isolate grid min-h-[236px] place-items-center overflow-hidden rounded-[20px] bg-[radial-gradient(circle_at_50%_45%,#1b2d4a,#0b1524_72%)] p-[18px] before:absolute before:inset-0 before:-z-1 before:bg-[linear-gradient(#ffffff0f_1px,transparent_1px),linear-gradient(90deg,#ffffff0f_1px,transparent_1px)] before:bg-size-[32px_32px] before:mask-[radial-gradient(black_30%,transparent_80%)] sm:min-h-[360px] sm:p-7 lg:group-even:order-2">
        <span className="absolute top-3 left-3 z-2 rounded-full border border-white/20 bg-white/10 px-[11px] py-1.5 font-sans text-xs font-bold text-white sm:top-[18px] sm:left-[18px]">
          Product {num(book.id)} · E-book
        </span>
        {previewFolder ? (
          <>
            <img
              src={previewImage(previewFolder, "en", 1, 540)}
              loading="lazy"
              alt={book.title}
              className="my-4 w-[46%] max-w-[202px] rounded-r-md shadow-[4px_2px_0_-1px_#eee,0_20px_30px_#0006] [transform:perspective(900px)_rotateY(-10deg)_rotateZ(0.6deg)] motion-safe:transition-transform motion-safe:duration-500 group-hover:[transform:perspective(900px)_rotateY(-3deg)]"
              width="540"
              height="764"
            />
            <div
              aria-hidden="true"
              className="absolute right-[5%] bottom-[6%] flex w-[23%] justify-end"
            >
              {[2, 3, 4].map((n) => (
                <img
                  key={n}
                  src={previewImage(previewFolder, "en", n, 160)}
                  loading="lazy"
                  alt=""
                  className="-ml-[35%] w-[58%] shrink-0 rounded-sm shadow-md first:translate-y-1 first:-rotate-[8deg] last:translate-y-1 last:rotate-[5deg]"
                />
              ))}
            </div>
          </>
        ) : (
          <div className="[perspective:1200px]">
            <GuideCover
              title={book.title}
              number={book.id}
              className="w-[138px] text-base shadow-[10px_2px_0_#e5e7eb,0_30px_50px_-15px_#000c] [transform:rotateY(-20deg)_rotateX(4deg)] transition-transform duration-500 group-hover:[transform:rotateY(-12deg)_rotateX(2deg)] sm:w-[200px] sm:text-xl"
            />
          </div>
        )}
      </div>
      <div className="min-w-0">
        <p className="mb-2 font-sans text-sm font-extrabold tracking-[.9px] text-[#b74606] uppercase sm:mb-2.5 sm:text-[15px]">
          Product {num(book.id)}
        </p>
        <div className="mb-2.5 flex flex-wrap gap-2 font-sans text-xs font-semibold sm:mb-3.5">
          <span className="rounded-full bg-[#fff1e4] px-[11px] py-[5px] text-[#a6390a]">
            📘 E-book (PDF)
          </span>
          <span className="rounded-full bg-indigo-50 px-[11px] py-[5px] text-indigo-800">
            {book.hinglish ? "English + Hinglish" : "English"}
          </span>
        </div>
        <h3 className="bundle-card-title mb-2 font-sans text-[21px] leading-[1.22] font-bold tracking-[-.01em] text-navy sm:mb-2.5 sm:text-[29px] lg:text-[32px]">
          {book.title}
        </h3>
        <p
          className="bundle-card-lead mb-3.5 text-[14.5px] leading-[1.6] font-medium text-slate-600 sm:mb-5 sm:text-[16.5px] [&_b]:text-slate-900"
          dangerouslySetInnerHTML={{ __html: book.lead }}
        />
        <h4 className="mb-2.5 font-sans text-xs font-bold tracking-[1.5px] text-slate-600 uppercase">
          What's inside
        </h4>
        <ul className="grid grid-cols-2 gap-x-2.5 gap-y-[7px] sm:gap-x-[18px]">
          {book.topics.map((topic) => (
            <li
              key={topic}
              className="flex items-start gap-1.5 text-sm leading-[1.4] text-slate-800 sm:gap-[9px]"
            >
              <span
                aria-hidden="true"
                className="mt-px grid size-[18px] shrink-0 place-items-center rounded-md bg-green-100 text-xs font-extrabold text-green-800"
              >
                ✓
              </span>
              {topic}
            </li>
          ))}
        </ul>
        <ul className="my-[18px] flex flex-wrap gap-2.5">
          {book.meta.map((meta) => {
            const label = meta.startsWith("Swipe file") ? "Swipe file" : meta.split(" ")[0];
            return (
              <li
                key={meta}
                className="rounded-[10px] bg-slate-100 px-3 py-[7px] text-sm font-medium text-slate-700"
              >
                {previewFolder ? (
                  <>
                    <strong className="font-extrabold text-navy">{label}</strong>
                    {meta.slice(label.length)}
                  </>
                ) : (
                  meta
                )}
              </li>
            );
          })}
        </ul>
        <button
          type="button"
          onClick={() => onOpen(book)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[11px] border-2 border-navy px-4 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white"
        >
          <svg
            aria-hidden="true"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {previewFolder ? "Read 6 free pages" : "Preview guide topics"}
        </button>
      </div>
    </article>
  );
}
