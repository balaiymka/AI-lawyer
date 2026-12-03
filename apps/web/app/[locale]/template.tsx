"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// Каждая навигация пересоздаёт template: страница мягко проявляется (без анимации при reduced-motion).
// Главная — во всю ширину (секции сами задают поля), остальные страницы — в прежнем контейнере.
export default function Template({ children }: { children: ReactNode }) {
  const path = usePathname();
  const landing = /^\/(ru|kk)\/?$/.test(path);
  const wide = /^\/(ru|kk)\/chat/.test(path); // чат: история · диалог · источники
  return landing ? (
    <main className="page-in">{children}</main>
  ) : (
    <main className={`page-in mx-auto w-full ${wide ? "max-w-[1440px]" : "max-w-6xl"} px-4 pb-28 pt-6 md:px-8 md:pb-16`}>{children}</main>
  );
}
