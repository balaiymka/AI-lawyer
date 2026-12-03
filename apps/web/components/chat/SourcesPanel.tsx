"use client";

import { clsx } from "clsx";
import { BookOpen, ExternalLink } from "lucide-react";
import { useEffect, useRef } from "react";

import type { Source } from "@/lib/chat";
import type { Dictionary } from "@/lib/i18n";

// «art42/p8» или «ZHO:art42/p8» → «ст. 42 п. 8»
function xrefLabel(path: string): string {
  const p = path.includes(":") ? path.split(":")[1] : path;
  const art = /art([\d-]+)/.exec(p)?.[1];
  const pt = /\/p([\d-]+)/.exec(p)?.[1];
  return [art && `ст. ${art}`, pt && `п. ${pt}`].filter(Boolean).join(" ") || p;
}

// Панель источников: все пункты закона, которые получила модель. Процитированные — подсвечены.
export function SourcesPanel({
  sources,
  cited,
  focused,
  t,
}: {
  sources: Source[];
  cited: Set<string>;
  focused: string | null;
  t: Dictionary["chat"];
}) {
  const refs = useRef(new Map<string, HTMLLIElement>());
  useEffect(() => {
    if (focused) refs.current.get(focused)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [focused]);

  return (
    <aside className="glass flex max-h-[calc(100dvh-7rem)] flex-col rounded-[28px]">
      <h2 className="flex items-center gap-2 border-b border-line px-5 py-4 text-sm font-medium">
        <BookOpen className="size-4 text-ice" aria-hidden />
        {t.sources}
        {sources.length > 0 && <span className="ml-auto rounded-full bg-surface-2 px-2 py-0.5 text-xs tabular">{sources.length}</span>}
      </h2>
      {sources.length === 0 ? (
        <p className="p-5 text-sm text-muted">{t.sourcesEmpty}</p>
      ) : (
        <ul className="space-y-2.5 overflow-y-auto p-3 [scrollbar-width:thin]">
          {sources.map((s) => {
            const isCited = cited.has(s.chunk_id);
            return (
              <li
                key={s.chunk_id}
                ref={(el) => {
                  if (el) refs.current.set(s.chunk_id, el);
                }}
                className={clsx(
                  "relative overflow-hidden rounded-[20px] border p-4 text-sm transition-[border-color,background-color,opacity] duration-300",
                  focused === s.chunk_id ? "border-ice/60 bg-ice/[0.08]" : isCited ? "border-line bg-surface-2" : "border-line/60 opacity-75 hover:opacity-100",
                )}
              >
                {isCited && <span aria-hidden className="absolute inset-y-4 left-0 w-[2px] rounded-full bg-success" />}
                <div className="flex items-start justify-between gap-2">
                  <p className="flex items-baseline gap-2 tabular">
                    {s.article && <span className="text-lg font-semibold leading-none tracking-[-0.02em] text-fg">ст. {s.article}</span>}
                    {s.point && <span className="text-xs font-semibold text-muted">п. {s.point}</span>}
                    {!s.article && !s.point && <span className="text-xs font-semibold">{s.path}</span>}
                  </p>
                  {s.url && (
                    <a href={s.url} target="_blank" rel="noreferrer" aria-label={t.openAdilet}
                      className="press -m-1.5 grid size-8 shrink-0 place-items-center rounded-full text-muted hover:bg-surface hover:text-ice">
                      <ExternalLink className="size-3.5" />
                    </a>
                  )}
                </div>
                <p className="mt-1.5 truncate text-[11px] text-muted" title={s.act_title}>{s.act_title}</p>
                {(s.xref_from || (s.is_current === false && s.version_date)) && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {s.xref_from && (
                      <span className="inline-flex rounded-full bg-ice/10 px-2 py-0.5 text-[10.5px] font-medium text-ice">
                        {t.xrefFrom} {xrefLabel(s.xref_from)}
                      </span>
                    )}
                    {s.is_current === false && s.version_date && (
                      <span className="inline-flex rounded-full bg-warning/15 px-2 py-0.5 text-[10.5px] font-medium text-warning tabular">
                        {s.version_date.split("-").reverse().join(".")} – {s.valid_to ? s.valid_to.split("-").reverse().join(".") : "…"}
                      </span>
                    )}
                  </div>
                )}
                <p className="mt-3 line-clamp-5 border-l border-line pl-3 text-xs leading-relaxed text-fg/80">{s.text}</p>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
}
