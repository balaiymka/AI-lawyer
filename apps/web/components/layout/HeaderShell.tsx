"use client";

import { clsx } from "clsx";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

// Шапка-материал: прозрачная над героем главной, после прокрутки — полупрозрачная с размытием.
// На главной всегда в тёмной гамме (герой тёмный в обеих темах).
export function HeaderShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const landing = /^\/(ru|kk)\/?$/.test(path);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      className={clsx(
        "top-0 z-40 w-full transition-[background-color,border-color,backdrop-filter] duration-300",
        landing ? "scope-dark fixed" : "sticky",
        landing && !scrolled && "!bg-transparent",
        scrolled || !landing ? "border-b border-line backdrop-blur-xl" : "border-b border-transparent",
        scrolled && landing && "!bg-[rgb(8_15_30/0.84)]",
        !landing && "bg-[color-mix(in_srgb,var(--bg)_78%,transparent)]",
      )}
    >
      {children}
    </header>
  );
}
