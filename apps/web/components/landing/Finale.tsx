import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Magnetic } from "@/components/fx/Magnetic";
import type { Dictionary, Locale } from "@/lib/i18n";

// Финал: словесный знак во всю ширину, единственное действие и дисклеймер.
export function Finale({ t, locale }: { t: Dictionary; locale: Locale }) {
  return (
    <section className="scope-dark relative overflow-hidden pb-32 pt-24 md:pb-20 md:pt-32">
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(60%_70%_at_50%_100%,rgb(168_213_255/0.14),transparent_70%)]" />
      <div className="relative mx-auto max-w-[1440px] px-4 text-center md:px-8">
        <p className="sd-reveal mx-auto max-w-xl text-lg leading-relaxed text-muted">{t.hero.lead}</p>
        <div className="sd-reveal mt-10 flex justify-center">
          <Magnetic>
            <Link href={`/${locale}/chat`}
              className="press inline-flex items-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-accent-fg shadow-[0_0_0_8px_rgb(168_213_255/0.1),0_24px_70px_-16px_rgb(168_213_255/0.7)]">
              {t.profile.ask}
              <ArrowUpRight className="size-5" aria-hidden />
            </Link>
          </Magnetic>
        </div>
        <p aria-hidden className="sd-reveal outline-chrome mt-20 select-none whitespace-nowrap text-[clamp(48px,13vw,220px)] font-semibold leading-none tracking-[-0.06em]">
          {t.brand}
        </p>
        <p className="mx-auto mt-10 max-w-2xl text-xs leading-relaxed text-muted">{t.disclaimer}</p>
      </div>
    </section>
  );
}
