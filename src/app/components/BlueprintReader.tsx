import { useEffect, useRef, useState, type RefObject } from "react";
import { checkoutHref } from "../../Checkout";
import type { Book } from "../types";
import { previewImage, price, num } from "../utils";

const pages = [1, 2, 3, 4, 5, 6];
// Compose lock backgrounds only from the free sample pages.
const lockBackground: Partial<Record<number, number>> = {
  2: 2, 3: 4, 5: 2, 7: 5, 8: 5, 9: 5, 11: 5, 12: 2, 13: 3, 14: 5, 15: 5, 16: 3,
  17: 6, 18: 6, 19: 1,
};
const lock = (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
  >
    <rect x="4" y="10" width="16" height="11" rx="2" />
    <path d="M7 10V7a5 5 0 0 1 10 0v3" />
  </svg>
);

type Props = {
  folder: string;
  dialogRef: RefObject<HTMLDialogElement | null>;
  book: Book;
  onClose: () => void;
};

export default function BlueprintReader({ dialogRef, book, folder, onClose }: Props) {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog?.open && !dialog.contains(document.activeElement)) {
      dialog.focus({ preventScroll: true });
    }
  }, [dialogRef, zoom, page, lang]);
  const start = useRef<[number, number] | null>(null);
  const locked = page === 7;
  const title = lang === "hi" ? book.hinglish : book.title;
  const edition = lang === "hi" ? "Hinglish" : "English";
  function go(next: number) {
    setZoom(false);
    setPage(Math.max(1, Math.min(7, next)));
  }
  function close() {
    if (zoom) setZoom(false);
    else onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="reader-title"
      className="blueprint-reader"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onKeyDown={(e) => {
        if (zoom) return;
        if (e.key === "ArrowLeft") go(page - 1);
        if (e.key === "ArrowRight") go(page + 1);
      }}
    >
      <div
        inert={zoom}
        className="flex h-full min-h-[540px] flex-col gap-3 p-3 sm:p-5 lg:px-7 lg:py-6"
      >
        <header className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
          <div className="w-[calc(100%-62px)] min-[900px]:w-auto">
            <p className="mb-1 font-sans text-[10px] font-bold tracking-[.16em] text-[#ffae49] uppercase sm:text-[13px]">
              Free preview · Product {num(book.id)}
            </p>
            <h2
              id="reader-title"
              className="font-sans text-base leading-tight font-bold tracking-tight sm:text-[22px] lg:text-[25px]"
            >
              {title}
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-400 sm:text-base">
              {edition} edition · <b className="text-white">{book.pages} pages</b> — first 6 pages
              free to read
            </p>
          </div>
          <div
            role="group"
            aria-label="Preview language"
            className="order-last mx-auto flex rounded-[14px] border border-white/10 bg-black/30 p-1 min-[900px]:order-none"
          >
            {(["en", "hi"] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className="rounded-[10px] px-4 py-2 text-sm font-bold text-slate-300 transition-colors aria-pressed:bg-white aria-pressed:text-slate-900 sm:py-2.5"
              >
                {l === "en" ? "English" : "Hinglish"}
              </button>
            ))}
          </div>
          <button autoFocus className="round-control" aria-label="Close preview" onClick={onClose}>
            ×
          </button>
        </header>
        <div
          className="page-stage relative grid min-h-0 flex-1 place-items-center"
          onTouchStart={(e) => {
            const t = e.touches[0];
            start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const [x, y] = start.current;
            start.current = null;
            const t = e.changedTouches[0];
            const dx = t.clientX - x;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - y) * 1.5)
              go(page + (dx < 0 ? 1 : -1));
          }}
        >
          {locked ? (
            <div className="reader-sheet locked-sheet relative isolate grid place-items-center overflow-hidden rounded-xl border border-orange-400/70 bg-slate-900 text-center shadow-[0_0_40px_#ff922933]">
              <img
                src={previewImage(folder, lang, lockBackground[book.id] ?? 6, 160)}
                alt=""
                className="absolute inset-0 -z-20 size-full scale-110 blur-md"
              />
              {book.id === 2 && (
                <div
                  aria-hidden="true"
                  className="absolute inset-x-2 top-2 -z-20 h-[18%] rounded-lg bg-[#cf1854] blur-md"
                />
              )}
              {[3, 7, 14].includes(book.id) && (
                <img
                  src={previewImage(folder, lang, 6, 160)}
                  alt=""
                  className="absolute inset-x-0 top-0 -z-20 h-[23%] w-full scale-110 object-cover object-[center_65%] blur-md"
                />
              )}
              <div className="absolute inset-0 -z-10 bg-linear-to-b from-[#0c192a99] to-[#0c192af2]" />
              <div className="flex flex-col items-center px-3">
                <span className="rounded-full bg-orange-400 px-6 py-2 text-xl text-navy">
                  {lock}
                </span>
                <h3 className="mt-2 font-sans text-[clamp(16px,4cqh,24px)] font-bold tracking-tight">
                  Page 7 onwards is locked
                </h3>
                <p className="mt-2 text-[clamp(12px,3cqh,16px)] text-slate-200">
                  Unlock all <strong className="text-white">{book.pages} pages</strong> of this
                  e-book — English + Hinglish.
                </p>
                <a
                  href={checkoutHref}
                  className="purchase-wave [--wave-color:#ff922b] relative mt-4 whitespace-nowrap rounded-[14px] bg-linear-to-b from-orange-400 to-orange-500 px-7 py-3 text-base font-extrabold text-navy shadow-[0_10px_25px_#ff861959] hover:brightness-110"
                >
                  Buy Now — {price}
                </a>
                <button
                  className="mt-2 py-1 text-sm font-semibold text-slate-300 underline"
                  onClick={() => go(6)}
                >
                  ‹ Back to page 6
                </button>
              </div>
            </div>
          ) : (
            <button
              key={lang + page}
              className="reader-sheet cursor-zoom-in overflow-hidden rounded-md bg-cover shadow-2xl"
              style={{ backgroundImage: "url(" + previewImage(folder, lang, page, 160) + ")" }}
              aria-label={"Zoom in on page " + page}
              onClick={() => setZoom(true)}
            >
              <img
                className="size-full"
                alt={edition + " edition, page " + page + " of " + book.pages}
                src={previewImage(folder, lang, page, 1440)}
              />
            </button>
          )}
        </div>
        <div className="flex items-center justify-center gap-2">
          {[-1, 1].map((step) => (
            <button
              key={step}
              aria-label={step < 0 ? "Previous page" : "Next page"}
              disabled={step < 0 ? page === 1 : locked}
              onClick={() => go(page + step)}
              className={"round-control page-arrow " + (step < 0 ? "left-0" : "right-0")}
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.4"
                className={step < 0 ? "rotate-180" : ""}
              >
                <path d="m7 3 6 7-6 7" />
              </svg>
            </button>
          ))}
          {[...pages, 7].map((n) => (
            <button
              key={n}
              aria-label={n === 7 ? "Locked pages" : "Page " + n}
              aria-current={n === page ? "page" : undefined}
              onClick={() => go(n)}
              className="relative grid aspect-[1/1.4] w-[11.5%] max-w-[59px] place-items-center overflow-hidden rounded border border-transparent bg-[#1b2e48] text-orange-400 outline-offset-2 transition-opacity last:border-orange-400/60 aria-current:outline-2 aria-current:outline-orange-400"
            >
              {n === 7 ? (
                lock
              ) : (
                <>
                  <img
                    src={previewImage(folder, lang, n, 160)}
                    alt=""
                    className={n === page ? "size-full" : "size-full opacity-50 hover:opacity-90"}
                  />
                  <span className="absolute bottom-0.5 left-0.5 grid size-4 place-items-center rounded-full bg-slate-900/85 text-[10px] font-bold text-white">
                    {n}
                  </span>
                </>
              )}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-center text-sm text-slate-400">
          {locked ? (
            "Free preview finished"
          ) : (
            <>
              Page <b className="text-white">{page}</b> of 6 free pages
            </>
          )}
        </p>
      </div>
      {zoom && (
        <div
          className="absolute inset-0 z-10 overflow-auto bg-slate-950"
          onClick={() => setZoom(false)}
        >
          <button
            autoFocus
            aria-label="Zoom out"
            className="round-control sticky top-2 left-[calc(100%-56px)] z-10 bg-slate-900!"
          >
            ×
          </button>
          <img
            src={previewImage(folder, lang, page, 1440)}
            className="mx-auto -mt-11 w-[max(800px,100%)] max-w-none cursor-zoom-out"
            alt={edition + " page " + page}
          />
        </div>
      )}
    </dialog>
  );
}
