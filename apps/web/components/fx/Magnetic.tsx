"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

// Магнитная обёртка: элемент тянется к курсору (только мышь), возвращается пружиной.
export function Magnetic({ children, strength = 0.28, className }: { children: ReactNode; strength?: number; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { visualDuration: 0.35, bounce: 0.2 }; // лёгкий отскок: движение порождено жестом
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  function move(e: PointerEvent<HTMLSpanElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  // className целиком задаёт display (напр. "hidden sm:inline-flex"), иначе — inline-flex
  return (
    <motion.span onPointerMove={move} onPointerLeave={leave} style={{ x: sx, y: sy }} className={className ?? "inline-flex"}>
      {children}
    </motion.span>
  );
}
