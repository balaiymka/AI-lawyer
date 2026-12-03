"use client";

import { clsx } from "clsx";
import { MessageCircle, Plus } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { apiGet, fmtDate } from "@/lib/api";
import type { Dictionary } from "@/lib/i18n";

type CaseRow = { id: string; title: string | null; updated_at: string; turns: number };

// История диалогов слева от чата (широкие экраны). Те же дела, что в профиле (/v1/cases).
// Перечитывается, когда у текущего диалога появляется дело — новый вопрос сразу встаёт наверх.
export function HistoryRail({ t, locale, current, onNew }: { t: Dictionary; locale: string; current: string | null; onNew: () => void }) {
  const [rows, setRows] = useState<CaseRow[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let live = true;
    apiGet<CaseRow[]>("/v1/cases")
      .then((r) => live && setRows(r))
      .catch(() => live && setError(true));
    return () => {
      live = false;
    };
  }, [current]);

  return (
    <nav aria-label={t.profile.cases} className="flex max-h-[calc(100dvh-7rem)] flex-col">
      <Link
        href={`/${locale}/chat`}
        onClick={onNew} // уже на /chat без дела — ссылка никуда не ведёт, поэтому чистим диалог сами
        className="press flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-ice/50 hover:bg-surface-2"
      >
        <Plus className="size-4 text-ice" aria-hidden />
        {t.chat.newChat}
      </Link>

      <p className="eyebrow mt-7 px-3">{t.profile.cases}</p>
      <ul className="-mx-1 mt-3 space-y-0.5 overflow-y-auto px-1 pb-4 [scrollbar-width:thin]">
        {!rows && !error && Array.from({ length: 4 }).map((_, i) => <li key={i} className="mx-3 my-3 h-8 animate-pulse rounded-lg bg-surface-2" />)}
        {error && <li className="px-3 text-xs text-muted">{t.chat.error}</li>}
        {rows?.length === 0 && <li className="px-3 text-xs leading-relaxed text-muted">{t.profile.empty}</li>}
        {rows?.map((r) => {
          const active = r.id === current;
          return (
            <li key={r.id}>
              <Link
                href={`/${locale}/chat?case=${r.id}`}
                aria-current={active ? "page" : undefined}
                className={clsx(
                  "group relative flex gap-2.5 rounded-2xl px-3 py-2.5 transition-colors",
                  active ? "bg-surface-2" : "hover:bg-surface",
                )}
              >
                {active && <span aria-hidden className="absolute inset-y-2.5 left-0 w-[2px] rounded-full bg-ice" />}
                <MessageCircle className={clsx("mt-0.5 size-3.5 shrink-0", active ? "text-ice" : "text-muted")} aria-hidden />
                <span className="min-w-0">
                  <span className={clsx("line-clamp-2 text-[13px] leading-snug [overflow-wrap:anywhere]", active ? "text-fg" : "text-fg/80")} title={r.title ?? undefined}>
                    {r.title || "…"}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-muted tabular">{fmtDate(r.updated_at, true)}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
