import { useEffect, useRef, useState } from "react";
import { num } from "../utils";
import type { Book } from "../types";
import BlueprintReader from "./BlueprintReader";

export default function ReaderDialog({ book, onClose }: { book: Book; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [page, setPage] = useState(0);
  const sections = Array.from({ length: Math.ceil(book.topics.length / 2) }, (_, index) =>
    book.topics.slice(index * 2, index * 2 + 2),
  );
  const title = lang === "hi" ? (book.hinglish ?? book.title) : book.title;

  useEffect(() => {
    const dialog = ref.current;
    const previous = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    const oldOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      dialog?.close();
      document.documentElement.style.overflow = oldOverflow;
      previous?.focus();
    };
  }, []);

  if (book.previewFolder) {
    return (
      <BlueprintReader dialogRef={ref} book={book} folder={book.previewFolder} onClose={onClose} />
    );
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="reader-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPage((p) => Math.max(0, p - 1));
        if (e.key === "ArrowRight") setPage((p) => Math.min(sections.length - 1, p + 1));
      }}
      className="fixed inset-0 m-auto max-h-[96dvh] w-[min(660px,calc(100%-20px))] max-w-none overflow-auto rounded-3xl border border-blue-300/30 bg-[#091b35] p-4 font-inter text-white shadow-2xl backdrop:bg-[#050a12db] sm:p-6"
    >
      <div className="mb-3.5 flex flex-wrap items-start justify-between gap-2">
        <div className="flex-1">
          <p className="font-sans text-xs font-semibold tracking-[.15em] text-[#ffe3a4] uppercase">
            Topic preview · Guide {num(book.id)}
          </p>
          <h2
            id="reader-title"
            className="font-sans text-lg leading-tight font-bold sm:text-[22px]"
          >
            {title}
          </h2>
          <p className="mt-1 text-sm text-slate-300">
            {lang === "en" ? "English" : "Hinglish"} edition ·{" "}
            <b className="text-white">{book.pages} pages</b>
            {lang === "hi" && " · Topic names shown in English"}
          </p>
        </div>
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close preview"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-white/10 text-xl hover:bg-white/20"
        >
          ×
        </button>
        {book.hinglish && (
          <div
            className="flex w-full gap-1 sm:order-0 sm:w-auto"
            role="group"
            aria-label="Preview language"
          >
            {(["en", "hi"] as const).map((l) => (
              <button
                type="button"
                key={l}
                aria-pressed={lang === l}
                onClick={() => setLang(l)}
                className="min-h-11 cursor-pointer rounded-lg px-3 text-sm font-semibold aria-pressed:bg-white aria-pressed:text-navy"
              >
                {l === "en" ? "English" : "Hinglish"}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="rounded-2xl bg-white p-5 text-[#091b35]" aria-live="polite">
        <p className="mb-3 text-sm font-semibold text-[#284b82]">
          Topics · {page + 1} of {sections.length}
        </p>
        <ul className="grid gap-2">
          {sections[page].map((topic) => (
            <li key={topic} className="rounded-xl bg-blue-50 px-4 py-3 text-sm font-semibold">
              {topic}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 flex flex-wrap justify-between gap-2">
        <button
          type="button"
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="min-h-11 cursor-pointer rounded-lg border border-white/30 px-3 text-sm disabled:cursor-default disabled:text-slate-400"
        >
          ‹ Previous
        </button>
        <button
          type="button"
          disabled={page === sections.length - 1}
          onClick={() => setPage(page + 1)}
          className="min-h-11 cursor-pointer rounded-lg border border-white/30 px-3 text-sm disabled:cursor-default disabled:text-slate-400"
        >
          Next ›
        </button>
      </div>
    </dialog>
  );
}
