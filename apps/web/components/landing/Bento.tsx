import { ArrowUpRight, BookOpen, FileSearch, History, MessageSquareText, ReceiptText, ShieldAlert } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Tilt } from "@/components/fx/Tilt";
import { QuorumDial } from "@/components/home/QuorumDial";
import { RouteTicket } from "@/components/home/RouteTicket";
import type { Dictionary, Locale } from "@/lib/i18n";

// Bento: блоки разного размера и характера. «Скоро» — честная пометка того, чего в продукте ещё нет.
function Tile({ href, icon, title, desc, soon, soonLabel, className, children }: {
  href: string; icon: ReactNode; title: string; desc: string; soon?: boolean; soonLabel: string; className?: string; children?: ReactNode;
}) {
  return (
    <Tilt className={`sd-reveal rounded-[28px] ${className ?? ""}`}>
      <Link href={href} className="group glass flex h-full flex-col rounded-[28px] p-6 transition-[border-color] duration-300 hover:border-ice/35">
        <span className="flex items-start justify-between">
          <span className="grid size-11 place-items-center rounded-2xl border border-line bg-surface-2 text-ice">{icon}</span>
          {soon ? (
            <span className="rounded-full border border-line px-2.5 py-1 text-[11px] font-medium text-muted">{soonLabel}</span>
          ) : (
            <ArrowUpRight className="size-5 text-muted transition-[color,transform] duration-300 ease-[var(--ease-out)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ice" aria-hidden />
          )}
        </span>
        <span className="mt-auto pt-10">
          <span className="block text-xl font-semibold tracking-[-0.02em]">{title}</span>
          <span className="mt-1.5 block max-w-[38ch] text-sm leading-relaxed text-muted">{desc}</span>
        </span>
        {children}
      </Link>
    </Tilt>
  );
}

export function Bento({ t, locale }: { t: Dictionary; locale: Locale }) {
  const s = t.services;
  const p = t.preview;
  return (
    <section className="scope-dark relative bg-graphite py-24 md:py-32" aria-labelledby="services">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="sd-reveal grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="eyebrow">03</p>
            <h2 id="services" className="mt-3 text-[clamp(36px,5vw,72px)] font-semibold leading-[0.95] tracking-[-0.04em]">
              {s.title}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">{t.trust}</p>
        </div>

        <div className="mt-12 grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-12">
          {/* Главный блок: консультация с живым фрагментом ответа */}
          <Tile href={`/${locale}/chat`} icon={<MessageSquareText className="size-5" />} title={s.consult[0]} desc={s.consult[1]}
            soonLabel={s.soon} className="md:col-span-7 md:row-span-2">
            <span className="mt-8 grid gap-3" aria-hidden>
              <span className="ml-auto max-w-[80%] rounded-[18px] rounded-br-md bg-accent px-4 py-3 text-sm text-accent-fg">{p.question}</span>
              <span className="flex gap-3">
                <span className="ai-orb mt-1 size-7 shrink-0" />
                <span className="rounded-[18px] rounded-tl-md border border-line bg-surface-2 px-4 py-3 text-sm leading-relaxed">
                  <span className="eyebrow block text-ice">{p.shortLabel}</span>
                  <span className="mt-1 block">{p.short}</span>
                  <span className="mt-2 inline-flex rounded-full border border-success/40 px-2 py-0.5 text-[11px] text-success">{t.route.basis}</span>
                </span>
              </span>
            </span>
          </Tile>
          <Tile href={`/${locale}/documents/complaint_housing_inspection`} icon={<ShieldAlert className="size-5" />} title={s.complaints[0]} desc={s.complaints[1]}
            soonLabel={s.soon} className="md:col-span-5" />
          <Tile href={`/${locale}/library`} icon={<BookOpen className="size-5" />} title={s.rights[0]} desc={s.rights[1]}
            soonLabel={s.soon} className="md:col-span-5" />

          <div className="sd-reveal md:col-span-5 md:row-span-2 [&>*]:h-full">
            <QuorumDial t={t} href={`/${locale}/calculators`} />
          </div>
          <div className="sd-reveal md:col-span-7 [&>*]:h-full">
            <RouteTicket t={t} locale={locale} />
          </div>
          <Tile href={`/${locale}/profile`} icon={<History className="size-5" />} title={s.history[0]} desc={s.history[1]}
            soonLabel={s.soon} className="md:col-span-3" />
          <Tile href={`/${locale}/chat`} icon={<ReceiptText className="size-5" />} title={s.bills[0]} desc={s.bills[1]} soon
            soonLabel={s.soon} className="md:col-span-2" />
          <Tile href={`/${locale}/chat`} icon={<FileSearch className="size-5" />} title={s.analysis[0]} desc={s.analysis[1]} soon
            soonLabel={s.soon} className="md:col-span-2" />
        </div>
      </div>
    </section>
  );
}
