import Lenis from "lenis";
import { useEffect } from "react";

export default function useLandingMotion(readerOpen: boolean) {
  useEffect(() => {
    if (readerOpen) return;

    if (!("matchMedia" in window)) return;
    const desktop = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let scroll: Lenis | undefined;
    function update() {
      scroll?.destroy();
      scroll = desktop.matches ? new Lenis({ autoRaf: true, lerp: 0.16 }) : undefined;
    }
    update();
    desktop.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      scroll?.destroy();
    };
  }, [readerOpen]);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const observer = new IntersectionObserver((entries) => {
      const rows = new Map<number, number>();
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);

        // Keep restored scroll positions and fast jumps immediately readable.
        const top = Math.round(boundingClientRect.top);
        if (!motion.matches || top < window.innerHeight * 0.7) continue;
        const column = rows.get(top) ?? 0;
        rows.set(top, column + 1);
        target.animate(
          [
            { opacity: 0.25, transform: "translateY(16px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 460,
            delay: Math.min(column * 45, 135),
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          },
        );
      }
    });

    document
      .querySelectorAll(
        "main :is(article, header:not(#order-printer *), section > h2, section > ol > li, [data-reveal])",
      )
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}
