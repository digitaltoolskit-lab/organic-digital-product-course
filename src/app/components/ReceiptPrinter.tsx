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
    const motion = matchMedia(
      "(height > 410px) and (prefers-reduced-motion: no-preference)",
    );
    let stop: (() => void) | undefined;
    function syncMode() {
      stop?.();
      const nativeFeed =
        CSS.supports("animation-timeline: view(block 0px 57cqw)") &&
        CSS.supports("animation-range: entry-crossing 0% entry-crossing 100%");
      stop = motion.matches && nativeFeed ? startScene() : undefined;
    }
    syncMode();
    motion.addEventListener("change", syncMode);
    return () => {
      motion.removeEventListener("change", syncMode);
      stop?.();
    };

    function startScene() {
      const controller = new AbortController();
      const { signal } = controller;
      let render: ((angle: number, width: number) => void) | undefined;
      let loading = false;
      let scrollFrame = 0;
      let angleFrame = 0;
      let nearby = false;
      let currentAngle = 0.55;
      let targetAngle = 0.55;
      let lastWidth = 0;
      let lastTime = 0;

      async function load() {
        loading = true;
        try {
          const { createPrinter } = await import("./printerScene");
          if (signal.aborted) return;
          render = await createPrinter(surface, signal);
          if (render && !signal.aborted) schedule();
        } catch {
          // The pre-rendered model uses the same slot coordinates without WebGL.
          if (!signal.aborted) printer.classList.remove("live");
        }
      }

      function update() {
        scrollFrame = 0;
        if (!loading) void load();
        if (!render) return;
        const slot = printer.getBoundingClientRect();
        if (!slot.width || slot.top - slot.width * 0.38 > window.innerHeight || slot.bottom < 0) return;
        const bill = sheet.getBoundingClientRect();
        if (bill.height) {
          const fed = Math.max(0, slot.top - bill.top);
          const progress = Math.min(1, fed / bill.height);
          const entry = Math.min(1, Math.max(0, (slot.bottom - window.innerHeight) / slot.height));
          targetAngle = 0.55 - 0.24 * entry ** 2 - 0.19 * progress;
          // Start at the current scroll position, even after a jump into the bill.
          if (lastWidth !== slot.width) currentAngle = targetAngle;
          lastWidth = slot.width;
          if (!angleFrame) angleFrame = requestAnimationFrame(smoothAngle);
        }
      }

      function smoothAngle(time: number) {
        angleFrame = 0;
        if (!render || !nearby) return;

        // Use elapsed time so the tilt feels the same at 60 Hz and 120 Hz.
        const elapsed = lastTime ? Math.min(50, time - lastTime) : 16;
        lastTime = time;
        currentAngle += (targetAngle - currentAngle) * (1 - Math.exp(-elapsed / 85));
        if (Math.abs(targetAngle - currentAngle) > 0.0008) {
          angleFrame = requestAnimationFrame(smoothAngle);
        } else {
          currentAngle = targetAngle;
          lastTime = 0;
        }
        render(currentAngle, lastWidth);
        printer.classList.add("live");
      }

      function schedule() {
        if (nearby && !scrollFrame) scrollFrame = requestAnimationFrame(update);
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
        cancelAnimationFrame(scrollFrame);
        cancelAnimationFrame(angleFrame);
        printer.classList.remove("live");
      };
    }
  }, []);

  return (
    <div ref={stage} id="order-printer" className="relative isolate mx-auto w-full max-w-[850px]">
      <div ref={paper} className="receipt-paper relative z-10 mx-auto w-[65%]">
        {children}
      </div>
      <div ref={machine} aria-hidden="true" className="printer-base">
        <div className="printer-body absolute inset-x-0 bottom-0 aspect-[100/95]">
          <img loading="lazy" src={printerStill} alt="" className="absolute inset-0 size-full" />
          <canvas ref={canvas} className="absolute inset-0 size-full opacity-0" />
        </div>
      </div>
      <div aria-hidden="true" className="printer-front">
        <div className="printer-mask">
          <img loading="lazy" src={printerStill} alt="" className="absolute inset-x-0 bottom-0 w-full" />
        </div>
      </div>
    </div>
  );
}
