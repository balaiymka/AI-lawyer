import type { ReactNode } from "react";

// Редакционная шапка внутренних страниц: подпись-линия, крупный заголовок, вводный текст, тонкая черта снизу.
export function PageHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: ReactNode }) {
  return (
    <header className="border-b border-line pb-8 md:pb-10">
      <p className="fade-up eyebrow flex items-center gap-3" style={{ animationDelay: "0ms" }}>
        <span className="h-px w-8 bg-current opacity-50" aria-hidden />
        {eyebrow}
      </p>
      <h1 className="fade-up mt-4 text-[clamp(40px,6vw,80px)] font-semibold leading-[0.95] tracking-[-0.045em]" style={{ animationDelay: "60ms" }}>
        {title}
      </h1>
      {subtitle && (
        <p className="fade-up mt-4 max-w-2xl text-[15px] leading-relaxed text-muted md:text-base" style={{ animationDelay: "120ms" }}>
          {subtitle}
        </p>
      )}
    </header>
  );
}
