"use client";

import { clsx } from "clsx";
import type { PointerEvent, ReactNode } from "react";

// 3D-наклон карточки к курсору (только мышь). Значения — в CSS-переменных, переход задан в .tilt.
export function Tilt({ children, className, max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  function move(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(x * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    el.dataset.active = "";
  }
  function leave(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
    delete el.dataset.active;
  }
  return (
    <div onPointerMove={move} onPointerLeave={leave} className={clsx("tilt spotlight", className)}>
      {children}
    </div>
  );
}
