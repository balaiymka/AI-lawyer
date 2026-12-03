import { BadgeCheck } from "lucide-react";

import { AskBox } from "@/components/home/AskBox";
import type { Dictionary } from "@/lib/i18n";

// Светлая редакционная секция: огромное контурное «СҰРАҚ · ВОПРОС» на фоне, поле вопроса.
export function AskSection({ t }: { t: Dictionary }) {
  const title = t.hero.askTitle;
  const cut = title.lastIndexOf(" ");
  return (
    <section id="ask" className="scope-light relative scroll-mt-16 overflow-hidden py-24 md:py-36" aria-labelledby="ask-title">
      <p aria-hidden className="sd-drift outline-chrome pointer-events-none absolute -top-2 left-0 whitespace-nowrap text-[clamp(120px,22vw,360px)] font-semibold leading-none tracking-[-0.06em]"
        style={{ ["--dir" as string]: -1 }}>
        СҰРАҚ · ВОПРОС · СҰРАҚ
      </p>
      <div className="relative mx-auto grid max-w-[1440px] items-end gap-10 px-4 pt-16 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:px-8 md:pt-40">
        <div className="sd-reveal">
          <p className="eyebrow">01</p>
          <h2 id="ask-title" className="mt-3 text-[clamp(40px,5.5vw,84px)] font-semibold leading-[0.95] tracking-[-0.045em]">
            {cut > 0 ? title.slice(0, cut) : title} {cut > 0 && <span className="serif-i font-medium text-ice">{title.slice(cut + 1)}</span>}
          </h2>
          <p className="mt-5 flex items-center gap-2 text-sm text-muted">
            <BadgeCheck className="size-4 shrink-0 text-success" aria-hidden />
            {t.trust}
          </p>
        </div>
        <div className="sd-reveal">
          <AskBox t={t} />
        </div>
      </div>
    </section>
  );
}
