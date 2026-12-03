"use client";
import { useState } from "react";
import { projectIdentity } from "./narrative";
import { asset, caseUrl, type CaseStudy, type Locale } from "./portfolio";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="btn btn-outline"
      onClick={() => window.print()}
    >
      {label}
      <span aria-hidden="true">↗</span>
    </button>
  );
}
export function PressVideo({ label, title }: { label: string; title: string }) {
  const [open, setOpen] = useState(false);
  return open ? (
    <iframe
      className="aspect-video w-full rounded-xl"
      src="https://www.youtube-nocookie.com/embed/6zPafpwKPs4"
      title={title}
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  ) : (
    <button
      type="button"
      className="btn btn-outline"
      onClick={() => setOpen(true)}
    >
      {label}
      <span aria-hidden="true">↗</span>
    </button>
  );
}
export function CaseIndex({
  items,
  lang,
}: {
  items: CaseStudy[];
  lang: Locale;
}) {
  const [filter, setFilter] = useState<"all" | CaseStudy["kind"]>("all");
  const tabs =
    lang === "pt"
      ? ["Todos os cases", "Experiência profissional", "Produtos em evolução"]
      : ["All case studies", "Professional experience", "Evolving products"];
  const values = ["all", "professional", "evolving"] as const;
  const visible = items.filter(
    (item) => filter === "all" || item.kind === filter,
  );
  return (
    <>
      <div
        className="mb-10 flex flex-wrap gap-2"
        role="group"
        aria-label={lang === "pt" ? "Filtrar cases" : "Filter case studies"}
      >
        {values.map((value, index) => (
          <button
            className="filter-button"
            type="button"
            aria-pressed={filter === value}
            key={value}
            onClick={() => setFilter(value)}
          >
            {tabs[index]}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {visible.length}{" "}
        {lang === "pt" ? "cases exibidos" : "case studies shown"}
      </p>
      <div className="divide-y divide-line">
        {visible.map((item, index) => (
          <a
            className="case-row group"
            href={caseUrl(lang, item.id)}
            key={item.id}
          >
            <span className="case-index-logo">
              {projectIdentity[item.id]?.image ? (
                <img
                  src={asset(projectIdentity[item.id].image!)}
                  alt={item.client}
                  width="100"
                  height="90"
                  loading="lazy"
                />
              ) : (
                String(index + 1).padStart(2, "0")
              )}
            </span>
            <div>
              <p className="label mb-3 text-ocean">{item.field}</p>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                {item.client}
              </h2>
              <p className="mt-4 max-w-2xl text-muted">{item.intro}</p>
              <p className="mt-5 text-sm text-muted">
                {item.stack.join(" · ")}
              </p>
            </div>
            <div className="flex items-center justify-between gap-5 md:flex-col md:items-end">
              <span className="status">{item.status}</span>
              <span aria-hidden="true" className="arrow-circle">
                ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
