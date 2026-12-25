import type { CSSProperties } from "react";
import type { audience, learn } from "../../reference-data";

type IconCardItem = (typeof learn)[number] | (typeof audience)[number];

export default function IconCard({ item, named = false }: { item: IconCardItem; named?: boolean }) {
  return (
    <article
      style={
        {
          "--card-color": item.color,
          "--card-bg": item.bg,
          "--card-line": item.line,
        } as CSSProperties
      }
      className="relative rounded-2xl border border-black/5 bg-white px-3 pt-5 pb-[18px] text-center shadow-[0_2px_12px_#0000000a] transition-transform hover:-translate-y-1 after:absolute after:inset-x-[15%] after:bottom-0 after:h-[3px] after:rounded-t after:bg-(--card-line) md:px-[18px] md:pt-7 md:pb-6"
    >
      <span
        aria-hidden="true"
        className="mx-auto mb-3 grid size-11 place-items-center rounded-[14px] bg-(--card-bg) text-xl md:mb-4 md:size-[52px] md:text-2xl"
      >
        {item.icon}
      </span>
      {named ? (
        <>
          <h3 className="font-bold text-[#1a1a2e]">{item.title}</h3>
          <p className="mt-1 text-sm text-slate-700">{item.desc}</p>
          <span className="mt-3 inline-block rounded-full bg-(--card-bg) px-2.5 py-1 text-xs font-semibold text-slate-800">
            {item.tag}
          </span>
        </>
      ) : (
        <p className="text-sm leading-normal font-medium text-[#333]">
          <strong className="font-bold text-(--card-color)">{item.title}</strong> — {item.desc}
        </p>
      )}
    </article>
  );
}
