import { BadgeCheck, Check, FileText } from "lucide-react";
import type { CSSProperties } from "react";

import type { Dictionary } from "@/lib/i18n";

const at = (from: number) => ({ "--from": from }) as CSSProperties;

// Демонстрация: прокрутка закреплённой секции «собирает» ответ AI-юриста по реальным этапам чата.
// Без поддержки scroll-driven анимаций или при reduced-motion секция статична и короткая.
export function DemoSequence({ t }: { t: Dictionary }) {
  const p = t.preview;
  const stages = Object.values(t.chat.stages);
  return (
    <section className="demo-stage demo-tall scope-dark relative" aria-labelledby="demo">
      <div className="demo-pin">
        <div className="mx-auto grid h-full max-w-[1440px] items-center gap-10 px-4 py-20 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:px-8">
          <div>
            <p className="eyebrow">04</p>
            <h2 id="demo" className="mt-3 text-[clamp(36px,5vw,72px)] font-semibold leading-[0.95] tracking-[-0.04em]">
              {p.title}
            </h2>
            <div className="mt-8 h-px w-full max-w-sm overflow-hidden bg-line" aria-hidden>
              <div className="demo-progress h-full bg-ice" />
            </div>
            <ol className="mt-8 space-y-4">
              {stages.map((s, n) => (
                <li key={s} className="demo-step flex items-center gap-3 text-[15px]" style={at(8 + n * 12)}>
                  <span className="grid size-7 place-items-center rounded-full border border-ice/40 text-ice"><Check className="size-3.5" aria-hidden /></span>
                  {s}
                </li>
              ))}
            </ol>
          </div>

          <div className="relative rounded-[32px] border border-line bg-[rgb(20_27_38/0.7)] p-5 shadow-[var(--shadow)] backdrop-blur-xl md:p-7">
            <div className="flex items-center gap-2 border-b border-line pb-4" aria-hidden>
              <span className="ai-orb size-6" />
              <span className="text-sm font-medium">{t.hero.previewName}</span>
              <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-[11px] text-muted">{p.badge}</span>
            </div>
            <div className="space-y-4 pt-5">
              <p className="demo-step ml-auto w-fit max-w-[85%] rounded-[18px] rounded-br-md bg-accent px-4 py-3 text-sm text-accent-fg" style={at(0)}>
                {p.question}
              </p>
              <div className="demo-step space-y-2" style={at(52)}>
                <p className="eyebrow text-ice">{p.shortLabel}</p>
                <p className="text-lg leading-snug">{p.short}</p>
              </div>
              <p className="demo-step inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-success/10 px-2.5 py-1 text-xs text-success" style={at(60)}>
                <BadgeCheck className="size-3.5" aria-hidden />
                {t.route.basis}
              </p>
              <div className="demo-step" style={at(66)}>
                <p className="eyebrow">{p.stepsLabel}</p>
                <ol className="mt-3 space-y-2.5">
                  {p.steps.map((s, n) => (
                    <li key={s} className="demo-step flex gap-3 text-sm leading-snug" style={at(70 + n * 6)}>
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-accent-soft text-[11px] font-semibold text-ice tabular">{n + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="demo-step flex items-center gap-3 rounded-2xl border border-dashed border-line p-3" style={at(88)}>
                <FileText className="size-5 shrink-0 text-ice" aria-hidden />
                <span className="flex-1 text-sm font-medium">{p.doc}</span>
                <span className="rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-fg">{p.docCta}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
