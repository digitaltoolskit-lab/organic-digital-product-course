import { useEffect } from "react";
import Lenis from "lenis";

export default function useLandingMotion() {
  useEffect(() => {
    // Give mouse wheels a short glide while leaving touch scrolling native.
    const desktop = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let scroll: Lenis | undefined;
    function update() {
      scroll?.destroy();
      scroll = desktop.matches
        ? new Lenis({
            autoRaf: true,
            lerp: 0.26,
            prevent: (node) => node instanceof HTMLDialogElement,
          })
        : undefined;
    }
    update();
    desktop.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      scroll?.destroy();
    };
  }, []);

  // Only animate loops close to the viewport.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      }
    }, { rootMargin: "160px 0px" });
    document.querySelectorAll("main .purchase-wave, main [data-loop]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
        const lift = window.innerWidth < 768 ? 22 : 30;
        const animation = target.animate(
          [
            { opacity: 0.32, translate: `0 ${lift}px`, scale: cover ? "0.982" : "1" },
            { opacity: 1, translate: "0 0", scale: "1" },
          ],
          {
            duration: cover ? 720 : 620,
            delay: details && window.innerWidth >= 1024 ? 75 : Math.min(column * 45, 135),
            easing: "cubic-bezier(0.22, 0.68, 0.28, 1)",
            fill: "backwards",
          },
        );
        active.add(animation);
        animation.onfinish = () => active.delete(animation);
      }
      initial = false;
    }, { rootMargin: "0px 0px -24px" });

    document
      .querySelectorAll(
        "main :is(article:not(#bundle article), #bundle article > div, header:not(#order-printer *), section > h2, section > span:first-child, section > h2 + p, section > ol > li, [aria-labelledby='profit-heading'] > div, [data-reveal])",
      )
      .forEach((element) => observer.observe(element));
    // Products 11-20 mount only when the visitor expands the bundle.
    const grid = document.querySelector("[data-book-grid]");
    const additions = new MutationObserver((records) => {
      for (const record of records) {
        record.removedNodes.forEach((node) => {
          if (node instanceof Element) node.querySelectorAll(":scope > div").forEach((el) => observer.unobserve(el));
        });
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) node.querySelectorAll(":scope > div").forEach((el) => observer.observe(el));
        });
      }
    });
    if (grid) additions.observe(grid, { childList: true });
    return () => {
      additions.disconnect();
      observer.disconnect();
      motion.removeEventListener("change", stopAnimations);
      stopAnimations();
    };
  }, []);
}
