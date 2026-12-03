import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

import { Magnetic } from "@/components/fx/Magnetic";
import { CitySkyline } from "@/components/landing/CitySkyline";
import { GlassScene } from "@/components/landing/GlassScene";
import { PointerField } from "@/components/landing/PointerField";
import type { Dictionary, Locale } from "@/lib/i18n";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

// Герой: ночной город, огромная типографика, стеклянные весы поверх слова «ЮРИСТ».
export function Hero({ t, locale }: { t: Dictionary; locale: Locale }) {
  const h = t.hero;
  return (
    <section className="scope-dark relative isolate min-h-[640px] overflow-hidden h-[100svh]" aria-labelledby="hero-title">
      <PointerField className="hero-out absolute inset-0">
        {/* слой 0: город и свет горизонта */}
        <CitySkyline className="absolute inset-x-0 bottom-0 h-[78%]" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(90%_60%_at_70%_0%,rgb(168_213_255/0.10),transparent_60%)]" />
        <div aria-hidden className="blueprint absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />

        {/* слой 1: заголовок */}
        <div className="relative z-[1] mx-auto flex h-full max-w-[1440px] flex-col px-4 pb-8 pt-24 md:px-8 md:pt-28">
          <p className="fade-up eyebrow flex items-center gap-3 text-chrome" style={i(0)}>
            <span className="h-px w-10 bg-chrome/50" aria-hidden />
            {t.brandSub}
          </p>

          <h1 id="hero-title" className="mt-6 font-semibold leading-[0.86] tracking-[-0.055em] text-pearl">
            <span className="line-mask" style={i(0)}>
              <span className="text-[clamp(64px,13.5vw,212px)]">
                {h.h1a} <span className="serif-i align-[0.06em] text-[0.82em] font-medium tracking-[-0.02em] text-ice">{h.h1b}</span>
              </span>
            </span>
            <span className="line-mask" style={i(1)}>
              <span className="text-[clamp(64px,15vw,236px)]">{h.h1c}</span>
            </span>
          </h1>

          <div className="mt-auto grid items-end gap-8 md:grid-cols-[minmax(0,380px)_1fr]">
            <div className="relative z-[3] space-y-5">
              <p className="fade-up text-xl leading-snug text-pearl" style={i(1)}>{h.subtitle}</p>
              <p className="fade-up text-sm leading-relaxed text-[#9AA7B8]" style={i(2)}>{h.lead}</p>
              <div className="fade-up flex flex-wrap items-center gap-3" style={i(3)}>
                <Magnetic>
                  <Link href={`/${locale}/chat`}
                    className="press group inline-flex items-center gap-3 rounded-full bg-pearl py-2 pl-6 pr-2 text-[15px] font-semibold text-navy shadow-[0_0_0_6px_rgb(168_213_255/0.12),0_20px_50px_-12px_rgb(168_213_255/0.55)] hover:shadow-[0_0_0_8px_rgb(168_213_255/0.18),0_24px_60px_-12px_rgb(168_213_255/0.7)]">
                    {h.cta}
                    <span className="grid size-10 place-items-center rounded-full bg-navy text-ice">
                      <ArrowUpRight className="size-[18px] transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </Link>
                </Magnetic>
                <Link href={`/${locale}/documents`} className="press rounded-full px-4 py-3 text-sm font-medium text-chrome hover:text-pearl">
                  {t.nav.documents}
                </Link>
              </div>
            </div>

            <div className="fade-up flex items-center justify-between gap-4 md:justify-end" style={i(4)}>
              <ul className="flex flex-wrap gap-2" aria-label="Тіл / Язык">
                {["Қазақша", "Русский", "Шала-қазақша"].map((l) => (
                  <li key={l} className="rounded-full border border-chrome/20 bg-navy/60 px-3.5 py-1.5 text-xs text-chrome backdrop-blur-md">{l}</li>
                ))}
              </ul>
              <a href="#ask" className="press hidden size-11 shrink-0 place-items-center rounded-full border border-chrome/25 bg-navy/60 text-chrome backdrop-blur-md hover:text-pearl md:grid" aria-label={h.askTitle}>
                <ArrowDown className="size-4" aria-hidden />
              </a>
            </div>
          </div>
        </div>

        {/* слой 2: стеклянные весы перекрывают слово «ЮРИСТ» */}
        <GlassScene className="absolute right-[-6%] top-[8%] z-[2] h-[86%] w-[70%] max-md:right-[-30%] max-md:top-[22%] max-md:h-[34%] max-md:w-[90%] max-md:z-0 max-md:opacity-60" />
        {/* мобильный: подложка под текстом, чтобы весы не мешали читать */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[52%] bg-gradient-to-t from-navy via-navy/80 to-transparent md:hidden" />
      </PointerField>
    </section>
  );
}
