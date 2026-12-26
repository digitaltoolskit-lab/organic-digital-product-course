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
      scroll = desktop.matches ? new Lenis({ autoRaf: true, lerp: 0.1 }) : undefined;
    }
    update();
    desktop.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      scroll?.destroy();
    };
  }, [readerOpen]);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const active = new Set<Animation>();
    const stopAnimations = () => {
      active.forEach((animation) => animation.cancel());
      active.clear();
    };
    motion.addEventListener("change", stopAnimations);
    let initial = true;
    const observer = new IntersectionObserver((entries) => {
      const rows = new Map<number, number>();
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);

        // Keep restored scroll positions and fast jumps immediately readable.
        const top = Math.round(boundingClientRect.top);
        if (initial || !motion.matches || top < window.innerHeight * 0.65) continue;
        const column = rows.get(top) ?? 0;
        rows.set(top, column + 1);
        const cover = target.matches("#bundle article > div:first-child");
        const details = target.matches("#bundle article > div:last-child");
        const lift = window.innerWidth < 768 ? 26 : 38;
        const animation = target.animate(
          [
            { opacity: 0.08, translate: `0 ${lift}px`, scale: cover ? "0.965" : "1" },
            { opacity: 1, translate: "0 0", scale: "1" },
          ],
          {
            duration: cover ? 1100 : 920,
            delay: details && window.innerWidth >= 1024 ? 105 : Math.min(column * 70, 210),
            easing: "cubic-bezier(0.2, 0.72, 0.25, 1)",
            fill: "backwards",
          },
        );
        active.add(animation);
        animation.onfinish = () => active.delete(animation);
      }
      initial = false;
    });

    document
      .querySelectorAll(
        "main :is(article:not(#bundle article), #bundle article > div, header:not(#order-printer *), section > h2, section > span:first-child, section > h2 + p, section > ol > li, [aria-labelledby='profit-heading'] > div, [data-reveal])",
      )
      .forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stopAnimations);
      stopAnimations();
    };
  }, []);
}
