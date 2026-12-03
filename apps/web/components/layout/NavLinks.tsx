"use client";

import { clsx } from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Навигация текстом: активный пункт отмечен ледяной точкой, без «таблеток».
export function NavLinks({ links }: { links: { href: string; label: string }[] }) {
  const path = usePathname();
  return (
    <>
      {links.map((l, i) => {
        const active = i === 0 ? path === l.href : path.startsWith(l.href);
        return (
          <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined}
            className={clsx("relative whitespace-nowrap px-3 py-2 text-[13.5px] font-medium transition-colors duration-200",
              active ? "text-fg" : "text-muted hover:text-fg")}>
            {l.label}
            <span aria-hidden className={clsx("absolute inset-x-0 -bottom-0.5 mx-auto size-1 rounded-full bg-ice transition-[opacity,transform] duration-300",
              active ? "scale-100 opacity-100" : "scale-0 opacity-0")} />
          </Link>
        );
      })}
    </>
  );
}
