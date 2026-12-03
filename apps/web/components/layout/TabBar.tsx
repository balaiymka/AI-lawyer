"use client";

import { Calculator, FileText, House, MessageCircle, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import type { Dictionary, Locale } from "@/lib/i18n";

// Мобильная навигация, как нижний таб-бар в референсах. На десктопе скрыта.
export function TabBar({ locale, t }: { locale: Locale; t: Dictionary }) {
  const path = usePathname();
  if (path.includes("/admin")) return null; // в админке своё меню
  const items = [
    { icon: House, label: t.nav.home, href: `/${locale}`, active: path === `/${locale}` },
    { icon: MessageCircle, label: t.nav.chat, href: `/${locale}/chat`, active: path.startsWith(`/${locale}/chat`) },
    { icon: FileText, label: t.nav.documents, href: `/${locale}/documents`, active: path.startsWith(`/${locale}/documents`) },
    { icon: Calculator, label: t.nav.calculators, href: `/${locale}/calculators`, active: path.startsWith(`/${locale}/calculators`) },
    { icon: User, label: t.nav.profile, href: `/${locale}/profile`, active: path.startsWith(`/${locale}/profile`) },
  ];

  return (
    <nav
      aria-label="mobile"
      className="glass fixed inset-x-2 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 flex justify-between rounded-[26px] px-0.5 py-1.5 shadow-lg md:hidden"
    >
      {items.map(({ icon: Icon, label, active, href }) => (
        <Link
          key={label}
          href={href}
          aria-current={active ? "page" : undefined}
          className={`press flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-2xl px-0.5 py-1 text-[10px] leading-[1.15] ${
            active ? "text-fg" : "text-muted"
          }`}
        >
          <span className={`grid size-8 shrink-0 place-items-center rounded-full transition-colors duration-200 ${active ? "bg-accent text-accent-fg" : ""}`}>
            <Icon className="size-[18px]" aria-hidden />
          </span>
          <span className="line-clamp-2 w-full break-words text-center tracking-[-0.02em] [hyphens:auto]">{label}</span>
        </Link>
      ))}
    </nav>
  );
}
