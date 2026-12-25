import { useRef, useState } from "react";
import { bonuses } from "../../reference-data";

const imageRoot = `${import.meta.env.BASE_URL}bonuses/`;

export default function BonusesSection() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const active = selected === null ? null : bonuses[selected];

  function changeCover(step: number) {
    setSelected((index) =>
      index === null ? null : (index + step + bonuses.length) % bonuses.length,
    );
  }

  return (
    <section
      aria-labelledby="bonus-title"
      className="bg-[#091b35] bg-[radial-gradient(ellipse_80%_480px_at_50%_0%,#193959,transparent)] px-3 py-11 sm:px-6 sm:py-16"
    >
      <header className="mb-8 text-center sm:mb-11">
        <h2
          id="bonus-title"
          className="text-[clamp(24px,6.6vw,44px)] leading-tight font-extrabold tracking-tight text-white"
        >
          30 Premium{" "}
          <span className="bg-linear-to-b from-[#fff4cf] to-[#ffc356] bg-clip-text text-transparent">
            Bonuses
          </span>
        </h2>
        <p className="mt-2.5 flex items-center justify-center gap-3 text-[clamp(11px,3vw,15px)] font-semibold tracking-[0.06em] text-[#ffe3a4] sm:gap-5 sm:tracking-[0.12em]">
          <span className="hidden h-px w-20 bg-linear-to-r from-transparent to-[#ffd887] sm:block" />
          <span>
            BONUS WORTH <strong className="font-extrabold text-[#ffd05f]">9999/-</strong> ONLY FOR
            YOU
          </span>
          <span className="hidden h-px w-20 bg-linear-to-l from-transparent to-[#ffd887] sm:block" />
        </p>
      </header>
      <ol className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-3 md:gap-x-5 md:gap-y-7 lg:grid-cols-5">
        {bonuses.map(({ name, cover, coverAlt }, i) => (
          <li key={cover} className="min-w-0">
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={`View free bonus ${i + 1}: ${coverAlt ?? name}`}
              onClick={() => {
                setSelected(i);
                dialog.current?.showModal();
              }}
              className="relative block w-full cursor-zoom-in rounded-[15px] bg-linear-to-br from-[#fff1cb] via-[#bc9960] to-[#ffe7ad] p-[1.5px] shadow-[0_8px_20px_#020a1959] outline-offset-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:-translate-y-1 focus-visible:outline-amber-200"
            >
              <img
                src={`${imageRoot}${cover}.webp`}
                alt={coverAlt ?? name}
                width="640"
                height="640"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full rounded-[14px] bg-[#152e52] object-contain"
              />
              <span className="absolute -top-2 right-2 rounded-full border border-emerald-200 bg-linear-to-b from-[#108852] to-[#00673c] px-2.5 py-[3px] text-[10px] leading-3 font-bold tracking-[0.08em] text-white shadow-[0_2px_5px_#0004] sm:right-3 sm:px-3 sm:text-[11px]">
                FREE
              </span>
            </button>
          </li>
        ))}
      </ol>
      <dialog
        ref={dialog}
        data-lenis-prevent
        aria-label="Bonus cover preview"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") changeCover(-1);
          if (event.key === "ArrowRight") changeCover(1);
        }}
        className="m-auto w-[min(94vw,80dvh,920px)] max-w-none overflow-visible bg-transparent text-white backdrop:bg-[#020b1a]/90"
      >
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold">
          <span aria-live="polite" className="mr-auto">
            Bonus {(selected ?? 0) + 1} / {bonuses.length}
          </span>
          <button
            type="button"
            aria-label="Previous bonus"
            className="size-11 cursor-pointer rounded-full bg-white/15 text-xl hover:bg-white/25"
            onClick={() => changeCover(-1)}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next bonus"
            className="size-11 cursor-pointer rounded-full bg-white/15 text-xl hover:bg-white/25"
            onClick={() => changeCover(1)}
          >
            →
          </button>
          <button
            type="button"
            aria-label="Close preview"
            className="size-11 cursor-pointer rounded-full bg-white/15 text-2xl hover:bg-white/25"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
        </div>
        {active && (
          <img
            key={active.cover}
            src={`${imageRoot}${active.cover}-hd.webp`}
            alt={active.coverAlt ?? active.name}
            width="1600"
            height="1600"
            className="aspect-square w-full rounded-xl bg-[#091b35] bg-cover"
            style={{ backgroundImage: `url(${imageRoot}${active.cover}.webp)` }}
          />
        )}
      </dialog>
    </section>
  );
}
