"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, ClipboardList, Droplets, Hammer, Receipt, Volume2 } from "lucide-react";
import Link from "next/link";
import { useRef, type PointerEvent } from "react";

import { ArchArt } from "@/components/landing/ArchArt";
import type { Dictionary, Locale } from "@/lib/i18n";

// Горизонтальная карусель частых ситуаций. Глубина и масштаб центральной карточки — CSS scroll-driven (.depth-card),
// прилипание — scroll-snap. Мышью можно тянуть, клавиатурой — Tab по карточкам и стрелки-кнопки.
export function ScenarioCarousel({ t, locale }: { t: Dictionary; locale: Locale }) {
  const s = t.scenarios;
  const items = [
    { icon: Droplets, label: s.flood },
    { icon: ClipboardList, label: s.osiReport },
    { icon: Receipt, label: s.tariffs },
    { icon: Volume2, label: s.noise },
    { icon: Hammer, label: s.redevelopment },
    { icon: Building2, label: s.developer },
  ];
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const step = (dir: number) => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (el && card) el.scrollBy({ left: dir * (card.getBoundingClientRect().width + 24), behavior: "smooth" });
  };

  // Перетаскивание мышью: 1:1 с курсором, после отпускания доводит scroll-snap
  function down(e: PointerEvent<HTMLUListElement>) {
    if (e.pointerType !== "mouse" || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  }
  function move(e: PointerEvent<HTMLUListElement>) {
    const d = drag.current;
    const el = track.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 8) {
      d.moved = true;
      el.setPointerCapture(e.pointerId);
      el.style.scrollSnapType = "none";
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  }
  function up(e: PointerEvent<HTMLUListElement>) {
    const el = track.current;
    if (el && drag.current?.moved) {
      el.releasePointerCapture(e.pointerId);
      el.style.scrollSnapType = "";
      // не открывать карточку после перетаскивания
      const stop = (ev: Event) => ev.preventDefault();
      el.addEventListener("click", stop, { capture: true, once: true });
      setTimeout(() => el.removeEventListener("click", stop, { capture: true }), 0);
    }
    drag.current = null;
  }

  return (
    <section className="scope-dark relative overflow-hidden py-24 md:py-32" aria-labelledby="scenarios">
      <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-6 px-4 md:px-8">
        <div className="sd-reveal">
          <p className="eyebrow">02</p>
          <h2 id="scenarios" className="mt-3 text-[clamp(36px,5vw,72px)] font-semibold leading-[0.95] tracking-[-0.04em]">{s.title}</h2>
        </div>
        <div className="hidden gap-2 md:flex">
          {[-1, 1].map((d) => (
            <button key={d} type="button" onClick={() => step(d)} aria-label={d < 0 ? "←" : "→"}
              className="press grid size-12 place-items-center rounded-full border border-line text-chrome hover:border-ice/50 hover:text-ice">
              {d < 0 ? <ArrowLeft className="size-5" aria-hidden /> : <ArrowRight className="size-5" aria-hidden />}
            </button>
          ))}
        </div>
      </div>

      <ul
        ref={track}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[max(1rem,calc(50%-170px))] pb-6 [scrollbar-width:none] md:cursor-grab md:active:cursor-grabbing"
      >
        {items.map(({ icon: Icon, label }, n) => (
          <li key={label} className="depth-card w-[min(78vw,340px)] shrink-0 snap-center">
            <Link
              href={`/${locale}/chat?q=${encodeURIComponent(label)}`}
              draggable={false}
              className="group relative flex aspect-[300/400] flex-col justify-between overflow-hidden rounded-[28px] border border-line p-6 shadow-[var(--shadow)] transition-[border-color] duration-300 hover:border-ice/40"
            >
              <span className="absolute inset-0 transition-transform duration-[1200ms] ease-[var(--ease-out)] group-hover:scale-[1.06]">
                <ArchArt variant={n} />
              </span>
              <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              <span className="relative flex items-start justify-between">
                <span className="font-serif text-5xl italic leading-none text-chrome/80 tabular">{String(n + 1).padStart(2, "0")}</span>
                <span className="grid size-11 place-items-center rounded-full border border-chrome/25 bg-white/[0.06] text-ice backdrop-blur-md">
                  <Icon className="size-5" aria-hidden />
                </span>
              </span>
              <span className="relative flex items-end justify-between gap-3">
                <span className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-pearl">{label}</span>
                <ArrowUpRight className="size-5 shrink-0 text-ice transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
