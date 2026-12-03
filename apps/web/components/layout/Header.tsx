import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { LogoMark } from "@/components/brand/Logo";
import { Magnetic } from "@/components/fx/Magnetic";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { LangSwitch } from "@/components/layout/LangSwitch";
import { NavLinks } from "@/components/layout/NavLinks";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import type { Dictionary, Locale } from "@/lib/i18n";

export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const links = [
    { href: `/${locale}`, label: t.nav.home },
    { href: `/${locale}/chat`, label: t.nav.chat },
    { href: `/${locale}/documents`, label: t.nav.documents },
    { href: `/${locale}/calculators`, label: t.nav.calculators },
    { href: `/${locale}/library`, label: t.nav.library },
  ];

  return (
    <HeaderShell>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-4 md:px-8">
        <Link href={`/${locale}`} className="flex min-w-0 items-center gap-2.5 text-fg lg:shrink-0">
          <span className="shrink-0">
            <LogoMark size={34} />
          </span>
          <span className="leading-tight">
            <span className="block text-[13px] font-semibold tracking-[0.08em] min-[360px]:whitespace-nowrap">{t.brand}</span>
            <span className="hidden whitespace-nowrap text-[11px] text-muted sm:block lg:hidden xl:block">{t.brandSub}</span>
          </span>
        </Link>

        <nav className="mx-auto hidden shrink-0 items-center gap-1 lg:flex" aria-label="main">
          <NavLinks links={links} />
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <LangSwitch locale={locale} />
          <ThemeToggle labels={t.theme} />
          <Link href={`/${locale}/profile`} className="hidden whitespace-nowrap px-2 text-sm text-muted transition-colors hover:text-fg xl:block">
            {t.nav.login}
          </Link>
          <Magnetic className="hidden sm:inline-flex">
            <Link
              href={`/${locale}/chat`}
              className="press inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-accent py-2 pl-4 pr-3 text-sm font-semibold text-accent-fg shadow-[0_0_0_1px_rgb(168_213_255/0.25),0_8px_30px_-10px_rgb(168_213_255/0.6)] hover:brightness-105"
            >
              {t.profile.ask}
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Magnetic>
        </div>
      </div>
    </HeaderShell>
  );
}
