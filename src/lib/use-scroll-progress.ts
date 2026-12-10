"use client";

import { useEffect } from "react";

/**
 * Lightweight scroll-craft progress observer.
 * Computes normalized scroll progress (0..1) for every `[data-sc-section]` element
 * and writes it to `--sc-p` on the element.
 * Respects `prefers-reduced-motion: reduce` and `[data-a11y-stop-animations="true"]`.
 */
export function useScrollProgress() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const isReducedMotion = () =>
      motionQuery.matches ||
      document.documentElement.getAttribute("data-a11y-stop-animations") === "true";

    const updateSections = () => {
      const sections = document.querySelectorAll<HTMLElement>("[data-sc-section]");
      const vh = window.innerHeight || 1;
      const reduced = isReducedMotion();

      sections.forEach((el) => {
        if (reduced) {
          el.style.setProperty("--sc-p", "1");
          return;
        }

        const rect = el.getBoundingClientRect();
        const mode = el.dataset.scMode || "enter";

        let progress = 0;
        if (mode === "sticky") {
          // For sticky split-stage sections: 0 when top hits viewport top, 1 when bottom hits viewport bottom
          const scrollable = Math.max(1, rect.height - vh);
          progress = -rect.top / scrollable;
        } else {
          // Standard reveal/parallax: 0 when top enters bottom of viewport, 1 when top reaches 25% from top
          const total = vh * 0.75;
          progress = (vh - rect.top) / total;
        }

        const clamped = Math.max(0, Math.min(1, progress));
        el.style.setProperty("--sc-p", clamped.toFixed(4));
      });
    };

    let rafId = 0;
    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateSections();
      });
    };

    updateSections();

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    motionQuery.addEventListener("change", updateSections);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      motionQuery.removeEventListener("change", updateSections);
    };
  }, []);
}

export function ScrollProgressObserver() {
  useScrollProgress();
  return null;
}
