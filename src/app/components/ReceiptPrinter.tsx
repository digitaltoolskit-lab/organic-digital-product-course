import { useEffect, useRef, type ReactNode } from "react";

const printerStill = import.meta.env.BASE_URL + "printer-still.webp";

export default function ReceiptPrinter({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const machine = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const area = stage.current!;
    const sheet = paper.current!;
    const printer = machine.current!;
    const surface = canvas.current!;
    const desktop = matchMedia(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let stop: (() => void) | undefined;
    function syncMode() {
      stop?.();
      stop = desktop.matches ? startScene() : undefined;
    }
    syncMode();
    desktop.addEventListener("change", syncMode);
    return () => {
      desktop.removeEventListener("change", syncMode);
      stop?.();
    };

    function startScene() {
      const controller = new AbortController();
      const { signal } = controller;
      let render: ((angle: number, width: number) => void) | undefined;
      let loading = false;
      let frame = 0;
      let nearby = false;

      async function load() {
        loading = true;
        try {
          const { createPrinter } = await import("./printerScene");
          if (signal.aborted) return;
          render = await createPrinter(surface, signal);
          if (render) schedule();
        } catch {
          // The pre-rendered model uses the same slot coordinates without WebGL.
          printer.classList.remove("live");
        }
      }

      function update() {
        frame = 0;
        const slot = printer.getBoundingClientRect();
        const bill = sheet.getBoundingClientRect();
        const fed = Math.max(0, slot.top - bill.top);
        const hidden = Math.max(0, bill.height - fed);
        sheet.style.setProperty("--hidden-paper", `${hidden}px`);
        sheet.style.opacity = !fed ? "0" : "";
        if (!loading) void load();
        if (render && slot.width) {
          const progress = Math.min(1, fed / bill.height);
          const entry = Math.min(1, Math.max(0, (slot.bottom - window.innerHeight) / slot.height));
          render(0.55 - 0.24 * entry ** 2 - 0.19 * progress, slot.width);
          printer.classList.add("live");
        }
      }

      function schedule() {
        if (nearby && !frame) frame = requestAnimationFrame(update);
      }

      const observer =
        "IntersectionObserver" in window
          ? new IntersectionObserver(
              ([entry]) => {
                nearby = entry.isIntersecting;
                schedule();
              },
              { rootMargin: "850px 0px" },
            )
          : null;
      if (observer) {
        observer.observe(area);
      } else {
        nearby = true;
        schedule();
      }
      const resize = "ResizeObserver" in window ? new ResizeObserver(schedule) : null;
      resize?.observe(area);
      surface.addEventListener(
        "webglcontextlost",
        () => {
          render = undefined;
          printer.classList.remove("live");
        },
        { signal },
      );
      window.addEventListener("scroll", schedule, { passive: true, signal });
      window.addEventListener("resize", schedule, { signal });
      return () => {
        controller.abort();
        observer?.disconnect();
        resize?.disconnect();
        cancelAnimationFrame(frame);
        sheet.style.removeProperty("--hidden-paper");
        sheet.style.removeProperty("opacity");
        printer.classList.remove("live");
      };
    }
  }, []);

  return (
    <div ref={stage} id="order-printer" className="relative isolate mx-auto w-full max-w-[850px]">
      <div ref={paper} className="receipt-paper relative z-10 mx-auto w-[65%]">
        {children}
      </div>
      <div ref={machine} aria-hidden="true" className="printer-base pointer-events-none bottom-0">
        <div className="printer-body absolute inset-x-0 bottom-0 aspect-[100/95]">
          <img loading="lazy" src={printerStill} alt="" className="absolute inset-0 size-full" />
          <canvas ref={canvas} className="absolute inset-0 size-full opacity-0" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="printer-front"
        style={{ backgroundImage: `url("${printerStill}")` }}
      />
    </div>
  );
}
