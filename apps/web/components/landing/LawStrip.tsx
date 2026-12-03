import { LawTicker } from "@/components/home/LawTicker";
import type { Dictionary, Locale } from "@/lib/i18n";

// Нормы закона: две огромные контурные строки номеров статей движутся навстречу при прокрутке,
// под ними — кликабельная лента реальных норм из базы.
export function LawStrip({ t, locale }: { t: Dictionary; locale: Locale }) {
  const codes = t.ticker.items.map((it) => it.split(" — ")[0]);
  const row = (dir: number) => (
    <p aria-hidden className="sd-drift whitespace-nowrap text-[clamp(56px,10vw,160px)] font-semibold leading-[1.05] tracking-[-0.04em]" style={{ ["--dir" as string]: dir }}>
      {[...codes, ...codes].map((c, n) => (
        <span key={n} className={n % 2 ? "outline-chrome" : "serif-i text-fg/90"}> {c} ·</span>
      ))}
    </p>
  );
  return (
    <section className="scope-light relative overflow-hidden py-24 md:py-32" aria-labelledby="laws">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <p className="eyebrow">05</p>
        <h2 id="laws" className="sd-reveal mt-3 max-w-2xl text-[clamp(32px,4vw,56px)] font-semibold leading-[1] tracking-[-0.04em]">{t.ticker.label}</h2>
      </div>
      <div className="mt-10 -rotate-2 space-y-2">
        {row(1)}
        {row(-1)}
      </div>
      <div className="mx-auto mt-14 max-w-[1440px] px-4 md:px-8">
        <LawTicker t={t} locale={locale} />
      </div>
    </section>
  );
}
