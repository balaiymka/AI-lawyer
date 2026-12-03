"use client";

import { useEffect } from "react";

// Плавная прокрутка только на главной, только мышью и только если движение разрешено.
// Lenis прокручивает сам документ, поэтому sticky и scroll-driven анимации работают как обычно.
export function SmoothScroll() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop = () => {};
    void import("lenis").then(({ default: Lenis }) => {
      const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: true });
      let raf = requestAnimationFrame(function loop(time) {
        lenis.raf(time);
        raf = requestAnimationFrame(loop);
      });
      stop = () => {
        cancelAnimationFrame(raf);
        lenis.destroy();
      };
    });
    return () => stop();
  }, []);
  return null;
}
