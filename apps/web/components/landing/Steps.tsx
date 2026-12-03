import { MessageSquareText, Scale, Zap } from "lucide-react";
import type { CSSProperties } from "react";

import type { Dictionary } from "@/lib/i18n";

// «Три шага»: асимметричная лестница, огромные контурные цифры плывут с разной глубиной.
export function Steps({ t }: { t: Dictionary }) {
  const steps = [
    { icon: MessageSquareText, title: t.how.s1, text: t.how.s1t },
    { icon: Scale, title: t.how.s2, text: t.how.s2t },
    { icon: Zap, title: t.how.s3, text: t.how.s3t },
  ];
  return (
    <section className="scope-dark blueprint relative overflow-hidden bg-graphite py-24 md:py-36" aria-labelledby="how">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <p className="eyebrow">06</p>
        <h2 id="how" className="sd-reveal mt-3 text-[clamp(36px,5vw,72px)] font-semibold leading-[0.95] tracking-[-0.04em]">{t.how.title}</h2>
        <ol className="mt-16 grid gap-16 md:grid-cols-3 md:gap-8">
          {steps.map(({ icon: Icon, title, text }, n) => (
            <li key={title} className="relative md:[&:nth-child(2)]:mt-24 md:[&:nth-child(3)]:mt-48">
              <span aria-hidden className="sd-parallax outline-chrome pointer-events-none absolute -top-16 left-0 block text-[clamp(120px,16vw,240px)] font-semibold leading-none tracking-[-0.06em]"
                style={{ "--depth": 0.6 + n * 0.5 } as CSSProperties}>
                0{n + 1}
              </span>
              <div className="sd-reveal relative pt-24">
                <span className="grid size-12 place-items-center rounded-full border border-ice/30 bg-navy text-ice">
                  <Icon className="size-5" aria-hidden />
                </span>
                <p className="mt-6 text-3xl font-semibold tracking-[-0.03em]">
                  <span className="serif-i text-ice">{title}</span>
                </p>
                <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
