import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  asset,
  base,
  cases,
  caseUrl,
  copy,
  institutions,
  links,
  sections,
  url,
  type CaseStudy,
  type Locale,
  type Section,
} from "../portfolio";
import { press, resume } from "../history";
import { evolution } from "../evolution";
import { CaseIndex, PressVideo, PrintButton } from "../controls";

const site = "https://brunodevoceanoazul.github.io/portfolio";
type PageParams = { params: Promise<{ route?: string[] }> };
function resolve(route: string[] = []) {
  const [language = "pt", segment = "", id] = route;
  if (language !== "pt" && language !== "en") notFound();
  const lang: Locale = language;
  if (segment === "cases" && route.length === 3) {
    const study = cases[lang].find((item) => item.id === id);
    if (!study) notFound();
    return { lang, section: "projects" as Section, study };
  }
  if (route.length > 2) notFound();
  const section = (Object.keys(sections[lang]) as Section[]).find(
    (key) => sections[lang][key] === segment,
  );
  if (!section) notFound();
  return { lang, section, study: undefined };
}
export function generateStaticParams() {
  return [
    { route: [] },
    ...(["pt", "en"] as const).flatMap((lang) => [
      ...Object.values(sections[lang]).map((s) => ({
        route: s ? [lang, s] : [lang],
      })),
      ...cases[lang].map((item) => ({ route: [lang, "cases", item.id] })),
    ]),
  ];
}
export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang, section, study } = resolve((await params).route);
  const c = copy[lang];
  const title = study
    ? `${study.client} — ${study.title} | Bruno Bisogni`
    : section === "home"
      ? `Bruno Bisogni · ${c.eyebrow}`
      : `${c.nav[section]} · Bruno Bisogni`;
  const description =
    study?.intro ||
    (section === "resume"
      ? resume[lang].summary
      : section === "projects"
        ? c.caseIntro
        : c.intro);
  const routeFor = (language: Locale) =>
    study
      ? `/${language}/cases/${study.id}/`
      : `/${language}/${sections[language][section] ? sections[language][section] + "/" : ""}`;
  return {
    metadataBase: new URL(site),
    title,
    description,
    alternates: {
      canonical: site + routeFor(lang),
      languages: {
        "pt-BR": site + routeFor("pt"),
        en: site + routeFor("en"),
        "x-default": site + routeFor("pt"),
      },
    },
    openGraph: {
      title,
      description,
      url: site + routeFor(lang),
      type: "website",
      images: [
        { url: site + "/images/bruno-bisogni.jpg", alt: "Bruno Bisogni" },
      ],
    },
    twitter: { card: "summary_large_image", title, description },
    icons: { icon: asset("favicon.svg") },
  };
}
function Header({
  lang,
  section,
  study,
}: {
  lang: Locale;
  section: Section;
  study?: CaseStudy;
}) {
  const c = copy[lang];
  const nav = ["projects", "press", "resume", "freelance"] as const;
  return (
    <header className="site-header screen-only">
      <div className="shell flex min-h-22 items-center justify-between gap-4">
        <a
          className="flex items-center gap-3 font-bold tracking-tight"
          href={url(lang)}
        >
          <span className="brand-mark" aria-hidden="true">
            b.
          </span>
          <span>
            Bruno Bisogni
            <span className="mt-0.5 block text-[10px] font-medium tracking-[0.15em] text-muted">
              SOFTWARE ENGINEERING
            </span>
          </span>
        </a>
        <nav
          aria-label={lang === "pt" ? "Navegação principal" : "Main navigation"}
          className="hidden items-center gap-7 text-sm font-semibold lg:flex"
        >
          {nav.map((key) => (
            <a
              className="nav-link"
              href={url(lang, key)}
              aria-current={section === key ? "page" : undefined}
              key={key}
            >
              {c.nav[key]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <nav
            className="language-switch"
            aria-label={lang === "pt" ? "Idioma" : "Language"}
          >
            {(["pt", "en"] as const).map((language) => (
              <a
                key={language}
                href={
                  study ? caseUrl(language, study.id) : url(language, section)
                }
                hrefLang={language === "pt" ? "pt-BR" : "en"}
                lang={language === "pt" ? "pt-BR" : "en"}
                aria-current={lang === language ? "true" : undefined}
              >
                {language.toUpperCase()}
              </a>
            ))}
          </nav>
          <details className="mobile-menu lg:hidden">
            <summary aria-label={lang === "pt" ? "Abrir menu" : "Open menu"}>
              Menu <span aria-hidden="true">+</span>
            </summary>
            <nav aria-label={lang === "pt" ? "Menu móvel" : "Mobile menu"}>
              {nav.map((key) => (
                <a
                  href={url(lang, key)}
                  key={key}
                  aria-current={section === key ? "page" : undefined}
                >
                  {c.nav[key]}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
function Visual({
  study,
  large = false,
}: {
  study: CaseStudy;
  large?: boolean;
}) {
  return (
    <div
      className={`case-art art-${study.visual} ${large ? "art-large" : ""}`}
      aria-hidden="true"
    >
      <span className="art-label">{study.client}</span>
      <svg viewBox="0 0 600 340" fill="none" className="h-full w-full">
        <defs>
          <pattern
            id={`grid-${study.id}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M32 0H0V32"
              stroke="currentColor"
              strokeWidth=".5"
              opacity=".13"
            />
          </pattern>
        </defs>
        <rect width="600" height="340" fill={`url(#grid-${study.id})`} />
        {study.visual === "data" ? (
          <>
            <path
              d="M100 260H500M100 260V85"
              stroke="currentColor"
              opacity=".3"
            />
            {[90, 130, 108, 178, 155, 216].map((h, i) => (
              <rect
                key={i}
                x={135 + i * 55}
                y={260 - h}
                width="30"
                height={h}
                rx="3"
                fill="currentColor"
                opacity={0.2 + i * 0.12}
              />
            ))}
            <path
              d="M145 155L200 170L255 120L310 142L365 76L420 94L465 52"
              stroke="currentColor"
              strokeWidth="3"
            />
          </>
        ) : study.visual === "integration" ? (
          <>
            <rect
              x="72"
              y="110"
              width="132"
              height="120"
              rx="18"
              stroke="currentColor"
              strokeWidth="2"
            />
            <rect
              x="396"
              y="110"
              width="132"
              height="120"
              rx="18"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M204 145H396M204 195H396M380 133L396 145L380 157M220 183L204 195L220 207"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="300"
              cy="170"
              r="48"
              fill="var(--art-bg)"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M284 170H316M300 154V186"
              stroke="currentColor"
              strokeWidth="2"
            />
          </>
        ) : study.visual === "workflow" ? (
          <>
            <path d="M120 170H480" stroke="currentColor" strokeWidth="2" />
            {[120, 300, 480].map((x, i) => (
              <g key={x}>
                <rect
                  x={x - 43}
                  y="127"
                  width="86"
                  height="86"
                  rx="20"
                  fill="var(--art-bg)"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d={`M${x - 13} 170l9 9 19-20`}
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <text
                  x={x}
                  y="250"
                  textAnchor="middle"
                  fill="currentColor"
                  fontSize="12"
                  fontFamily="monospace"
                >
                  0{i + 1}
                </text>
              </g>
            ))}
          </>
        ) : (
          <>
            <circle
              cx="300"
              cy="170"
              r="92"
              stroke="currentColor"
              opacity=".25"
            />
            <circle
              cx="300"
              cy="170"
              r="132"
              stroke="currentColor"
              opacity=".15"
            />
            {[
              [300, 65],
              [395, 120],
              [395, 220],
              [300, 275],
              [205, 220],
              [205, 120],
            ].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <path
                  d={`M300 170L${x} ${y}`}
                  stroke="currentColor"
                  opacity=".35"
                />
                <circle
                  cx={x}
                  cy={y}
                  r="13"
                  fill="var(--art-bg)"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </g>
            ))}
            <circle cx="300" cy="170" r="35" fill="currentColor" />
            <circle cx="300" cy="170" r="9" fill="var(--art-bg)" />
          </>
        )}
      </svg>
      <span className="art-caption">{study.stack.slice(0, 3).join(" / ")}</span>
    </div>
  );
}
function StudyCard({ study, lang }: { study: CaseStudy; lang: Locale }) {
  return (
    <a href={caseUrl(lang, study.id)} className="study-card group">
      <Visual study={study} />
      <div className="flex items-start justify-between gap-4 pt-6">
        <div>
          <p className="label text-ocean">{study.field}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {study.client}
          </h3>
        </div>
        <span className="arrow-circle" aria-hidden="true">
          ↗
        </span>
      </div>
      <p className="mt-3 max-w-xl text-muted">{study.intro}</p>
      <p className="mt-5 text-xs font-medium text-muted">
        {study.period} <span className="mx-2 opacity-40">/</span> {study.status}
      </p>
    </a>
  );
}
function Ecosystem({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <section className="shell section-space" id="ecosystem">
      <div className="mb-12 grid gap-6 md:grid-cols-[1.15fr_1fr]">
        <h2 className="section-title">{c.ecosystem}</h2>
        <p className="max-w-lg self-end text-muted">{c.ecosystemIntro}</p>
      </div>
      <div className="grid gap-8 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
        {institutions.map((item) => (
          <a key={item.name} className="ecosystem-item group" href={item.url}>
            <div
              className={`logo-surface ${item.name === "Rocketseat" ? "logo-dark" : ""}`}
            >
              <img
                src={asset(item.image)}
                alt={item.name}
                width="200"
                height="50"
                loading="lazy"
              />
            </div>
            <p className="label mt-7 text-ocean">{item.type[lang]}</p>
            <h3 className="mt-2 flex items-center justify-between text-xl font-semibold">
              {item.name}
              <span aria-hidden="true">↗</span>
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              {item.description[lang]}
            </p>
          </a>
        ))}
      </div>
      <a
        className="mt-10 flex flex-col gap-4 rounded-xl bg-surface px-7 py-6 transition-colors hover:bg-line/40 sm:flex-row sm:items-center sm:justify-between"
        href="https://sebraeforstartups.sebraesp.com.br/wp-content/uploads/Listagem_startups_start_primeiras_vendas_2026-apos-lista-de-espera.pdf"
      >
        <div className="flex flex-wrap items-center gap-6">
          <img
            src={asset("brands/sebrae.png")}
            alt="Sebrae for Startups"
            width={160}
            height={60}
            loading="lazy"
            className="h-12 w-auto max-w-40 object-contain"
          />
          <div>
            <p className="label text-ocean">
              {lang === "pt"
                ? "Ecossistema de inovação"
                : "Innovation ecosystem"}
            </p>
            <p className="mt-2 font-semibold">
              Sebrae for Startups · Primeiras Vendas 2026
            </p>
            <p className="mt-1 text-sm text-muted">
              {lang === "pt"
                ? "HIVIUM na lista oficial de startups selecionadas."
                : "HIVIUM appears in the official selection of startups."}
            </p>
          </div>
        </div>
        <span className="text-sm font-semibold">
          {lang === "pt" ? "Ver seleção oficial" : "View official selection"} ↗
        </span>
      </a>
    </section>
  );
}
function Home({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <>
      <section className="shell hero-grid">
        <div className="py-9 md:py-14">
          <p className="label flex items-center gap-3 text-muted">
            <span className="h-2 w-2 rounded-full bg-ocean" />
            {c.eyebrow}
          </p>
          <h1 className="hero-title mt-9">
            {c.headline[0]}
            <br />
            {c.headline[1]}
            <br />
            <span className="text-ocean">{c.headline[2]}</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
            {c.intro}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-7">
            <a className="btn" href={url(lang, "projects")}>
              {c.cta}
              <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href={url(lang, "resume")}>
              {c.secondary}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
          <p className="mt-12 text-xs text-muted">{c.location}</p>
        </div>
        <figure className="portrait-panel">
          <img
            src={asset("images/bruno-bisogni.jpg")}
            alt="Bruno Bisogni"
            width="640"
            height="800"
            fetchPriority="high"
            className="h-full w-full object-cover object-top"
          />
          <figcaption>
            <span className="label">Bruno Bisogni</span>
            <span className="mt-2 block text-2xl font-semibold tracking-tight">
              Backend. Full stack.
              <br />
              Tech lead.
            </span>
          </figcaption>
          <span className="portrait-index" aria-hidden="true">
            01 / PORTFOLIO
          </span>
        </figure>
      </section>
      <div className="border-y border-line">
        <div className="shell flex flex-wrap items-center justify-between gap-5 py-6">
          <p className="flex items-center gap-3 text-sm">
            <span className="availability-dot" />
            {c.available}
          </p>
          <p className="text-sm text-muted">
            TypeScript <span className="mx-2 text-line">/</span> Node.js{" "}
            <span className="mx-2 text-line">/</span> Python{" "}
            <span className="mx-2 text-line">/</span> SQL
          </p>
        </div>
      </div>
      <section className="shell section-space">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label mb-4 text-ocean">
              {lang === "pt" ? "Seleção de trabalho" : "Selected work"}
            </p>
            <h2 className="section-title max-w-2xl">{c.selected}</h2>
            <p className="mt-5 max-w-2xl text-muted">{c.selectedIntro}</p>
          </div>
          <a className="text-link" href={url(lang, "projects")}>
            {c.all} ↗
          </a>
        </div>
        <div className="grid gap-12 md:grid-cols-2">
          {["periscopio", "iris", "wtime", "like-a-bus"].map((id) => (
            <StudyCard
              key={id}
              study={cases[lang].find((x) => x.id === id)!}
              lang={lang}
            />
          ))}
        </div>
        <div className="mt-12 grid items-center gap-8 rounded-2xl bg-surface p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="label text-ocean">
              {lang === "pt"
                ? "Engenharia em profundidade"
                : "Engineering in depth"}
            </p>
            <h3 className="mt-5 text-3xl font-semibold tracking-tight">
              Periscópio
            </h3>
            <p className="mt-4 text-muted">
              {lang === "pt"
                ? "Máquina de estados, permissões e concorrência: um case de implementação em saúde e educação."
                : "State machines, permissions, and concurrency: an implementation case in healthcare and education."}
            </p>
            <p className="mt-4 text-xs text-muted">{cases[lang][3].status}</p>
            <a className="text-link mt-7" href={caseUrl(lang, "periscopio")}>
              {c.viewCase} ↗
            </a>
          </div>
          <Visual study={cases[lang][3]} />
        </div>
      </section>
      <section className="border-y border-line bg-surface/50">
        <div className="shell section-space">
          <div className="grid gap-10 lg:grid-cols-2">
            <h2 className="section-title">{c.approach}</h2>
            <p className="max-w-xl text-lg leading-8 text-muted">
              {c.approachText}
            </p>
          </div>
          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {c.principles.map(([title, detail], i) => (
              <li key={title} className="border-t border-line pt-6">
                <span className="label text-ocean">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Ecosystem lang={lang} />
    </>
  );
}
function Heading({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="page-heading">
      <p className="label text-ocean">{label}</p>
      <h1 className="page-title mt-6">{title}</h1>
      {intro && (
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{intro}</p>
      )}
    </header>
  );
}
function Projects({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <div className="shell pb-24">
      <Heading
        label="Portfolio / Cases"
        title={c.selected}
        intro={c.caseIntro}
      />
      <CaseIndex lang={lang} items={cases[lang]} />
      <p className="mt-10 max-w-2xl text-sm text-muted">{c.private}</p>
    </div>
  );
}
function CasePage({ lang, study }: { lang: Locale; study: CaseStudy }) {
  const c = copy[lang];
  const next =
    cases[lang][
      (cases[lang].findIndex((x) => x.id === study.id) + 1) % cases[lang].length
    ];
  return (
    <article className="shell pb-24">
      <header className="pt-10">
        <a href={url(lang, "projects")} className="text-link text-sm">
          ← {c.back}
        </a>
        <div className="mt-14 grid gap-8 lg:grid-cols-[1.7fr_1fr]">
          <div>
            <p className="label text-ocean">
              {study.field} / {study.client}
            </p>
            <h1 className="page-title mt-6">{study.title}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-muted">
              {study.intro}
            </p>
          </div>
          <dl className="case-facts">
            <div>
              <dt>{lang === "pt" ? "Meu papel" : "My role"}</dt>
              <dd>{study.role}</dd>
            </div>
            <div>
              <dt>{lang === "pt" ? "Período" : "Period"}</dt>
              <dd>{study.period}</dd>
            </div>
            <div>
              <dt>{lang === "pt" ? "Estágio" : "Stage"}</dt>
              <dd>{study.status}</dd>
            </div>
          </dl>
        </div>
        <div className="my-12 flex flex-wrap gap-2">
          {study.stack.map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>
      </header>
      <Visual study={study} large />
      <div className="case-body">
        {evolution[lang][study.id] && (
          <section>
            <h2>
              {lang === "pt" ? "Evolução da entrega" : "Delivery evolution"}
            </h2>
            <div>
              <ol className="space-y-7 border-l border-line pl-6">
                {evolution[lang][study.id]!.phases.map((phase, index) => (
                  <li key={phase.title} className="list-none">
                    <span className="label text-ocean">0{index + 1}</span>
                    <h3 className="mt-2 font-semibold">{phase.title}</h3>
                    <p className="mt-2">{phase.detail}</p>
                  </li>
                ))}
              </ol>
              {evolution[lang][study.id]!.origin && (
                <p className="mt-8 text-sm">
                  <a
                    className="underline underline-offset-4"
                    href={evolution[lang][study.id]!.origin!.url}
                  >
                    {evolution[lang][study.id]!.origin!.text} ↗
                  </a>
                </p>
              )}
            </div>
          </section>
        )}
        <section>
          <h2>{c.problem}</h2>
          <p>{study.problem}</p>
        </section>
        <section>
          <h2>{c.contribution}</h2>
          <ul>
            {study.contribution.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{c.decisions}</h2>
          <ul>
            {study.decisions.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section className="learning-section">
          <h2>{c.learning}</h2>
          <ul>
            {study.learning.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2>{c.outcome}</h2>
          <p>{study.outcome}</p>
        </section>
        <section>
          <h2>{c.context}</h2>
          <a className="text-link" href={study.source.url}>
            {study.source.label} ↗
          </a>
          {study.references && (
            <ul className="mt-5 space-y-3">
              {study.references.map((reference) => (
                <li key={reference.url}>
                  <a className="text-link" href={reference.url}>
                    {reference.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
        <a className="text-link" href={url(lang, "projects")}>
          ← {c.all}
        </a>
        <a className="text-link" href={caseUrl(lang, next.id)}>
          {c.next}: {next.client} ↗
        </a>
      </div>
    </article>
  );
}
function Resume({ lang }: { lang: Locale }) {
  const c = copy[lang],
    cv = resume[lang];
  return (
    <article className="shell cv">
      <header className="page-heading">
        <p className="label text-ocean screen-only">{c.nav.resume}</p>
        <h1 className="page-title mt-5">Bruno Bisogni</h1>
        <p className="mt-5 text-xl">{c.cv}</p>
        <ul className="contacts mt-6">
          <li>{c.location}</li>
          <li>
            <a href={`mailto:${links.email}`}>{links.email}</a>
          </li>
          <li>
            <a href={links.linkedin}>linkedin.com/in/brunobisogni</a>
          </li>
          <li>
            <a href={links.github}>github.com/brunodevoceanoazul</a>
          </li>
        </ul>
        <div className="mt-7 flex flex-wrap gap-4 screen-only">
          <a
            className="btn"
            href={asset(`cv/bruno-bisogni-senior-${lang}.pdf`)}
            download
          >
            {c.pdf} ↓
          </a>
          <PrintButton label={c.print} />
        </div>
      </header>
      <p className="max-w-4xl text-lg leading-8 text-muted">{cv.summary}</p>
      <section>
        <h2>{c.skills}</h2>
        <ul>
          {cv.skills.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{c.experience}</h2>
        {cv.roles.map(([role, detail]) => (
          <div className="role" key={role}>
            <h3>{role}</h3>
            <p>{detail}</p>
          </div>
        ))}
      </section>
      <section>
        <h2>{c.education}</h2>
        <ul>
          {cv.qualifications.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </section>
      <section>
        <h2>{c.languages}</h2>
        <p>{cv.languages}</p>
      </section>
    </article>
  );
}
function Press({ lang }: { lang: Locale }) {
  const c = copy[lang],
    media = press[lang];
  return (
    <div className="shell pb-24">
      <Heading
        label={
          lang === "pt"
            ? "Trajetória & reconhecimento"
            : "Journey & recognition"
        }
        title={c.press}
        intro={c.pressIntro}
      />
      <ol className="press-timeline">
        {media.items.map(([year, title, label, detail, sources]) => (
          <li key={title}>
            <time dateTime={year}>{year}</time>
            <article>
              <p className="label text-ocean">{label}</p>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                {title}
              </h2>
              <p className="mt-5 max-w-3xl leading-8 text-muted">{detail}</p>
              <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                {sources.map(([link, label]) => (
                  <li key={link}>
                    <a href={link} className="text-link text-sm">
                      {label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
      <section className="mt-12 rounded-2xl bg-surface p-7 sm:p-10">
        <h2 className="mb-6 text-2xl font-semibold">{media.videoTitle}</h2>
        <PressVideo title={media.videoTitle} label={media.videoToggle} />
      </section>
    </div>
  );
}
function Freelance({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <div className="shell pb-24">
      <Heading
        label={c.nav.freelance}
        title={c.freelance}
        intro={c.freelanceIntro}
      />
      <div className="grid gap-9 md:grid-cols-3">
        {c.services.map(([title, detail], i) => (
          <article key={title} className="border-t border-line pt-7">
            <p className="label text-ocean">0{i + 1}</p>
            <h2 className="mt-7 text-2xl font-semibold">{title}</h2>
            <p className="mt-4 leading-8 text-muted">{detail}</p>
          </article>
        ))}
      </div>
      <div className="mt-16 border-t border-line pt-8">
        <a href={`mailto:${links.email}`} className="btn">
          {c.contactCta} ↗
        </a>
      </div>
    </div>
  );
}
function Data({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <div className="shell pb-24">
      <Heading
        label="SQL / BigQuery / Power BI"
        title={c.dataTitle}
        intro={c.dataIntro}
      />
      <StudyCard lang={lang} study={cases[lang][0]} />
    </div>
  );
}
function LinkHub({ lang }: { lang: Locale }) {
  const pt = lang === "pt";
  const items = [
    [
      pt ? "Meu currículo em PDF" : "Download my résumé",
      pt ? "Tech Lead / Full Stack Sênior" : "Tech Lead / Senior Full Stack",
      asset(`cv/bruno-bisogni-senior-${lang}.pdf`),
    ],
    [
      pt ? "Portfólio e cases técnicos" : "Portfolio & technical case studies",
      pt
        ? "Problema, contribuição e decisões de engenharia"
        : "Problems, contributions and engineering decisions",
      url(lang, "projects"),
    ],
    [
      pt ? "Prêmios e matérias" : "Awards & press coverage",
      pt
        ? "Reportagens, registros e trajetória"
        : "Reports, public records and career journey",
      url(lang, "press"),
    ],
    [
      "LinkedIn",
      pt
        ? "Experiência e conexões profissionais"
        : "Professional experience and connections",
      links.linkedin,
    ],
    [
      "GitHub",
      pt ? "Código e projetos públicos" : "Public code and projects",
      links.github,
    ],
    [
      pt ? "Vamos conversar" : "Get in touch",
      links.email,
      `mailto:${links.email}`,
    ],
  ];
  return (
    <section className="shell max-w-2xl pb-24 pt-14">
      <div className="flex items-center gap-5">
        <img
          className="h-20 w-20 rounded-full object-cover"
          src={asset("images/bruno-bisogni.jpg")}
          alt="Bruno Bisogni"
          width="80"
          height="80"
        />
        <div>
          <p className="label text-ocean">Bruno Bisogni</p>
          <h1 className="mt-2 text-2xl font-semibold">
            Tech Lead / Full Stack
          </h1>
        </div>
      </div>
      <p className="my-8 max-w-xl text-muted">
        {pt
          ? "Código, produto e dados para transformar problemas reais em soluções. Conheça meu trabalho ou entre em contato para uma oportunidade."
          : "Code, product and data to turn real problems into solutions. Explore my work or get in touch about an opportunity."}
      </p>
      <nav
        aria-label={
          pt ? "Currículo, redes e contato" : "Résumé, social links and contact"
        }
        className="grid gap-4"
      >
        {items.map(([title, detail, href]) => (
          <a
            key={title}
            href={href}
            className="group flex items-center justify-between gap-5 rounded-xl border border-line bg-white p-5 hover:border-ocean"
          >
            <span>
              <span className="block font-semibold">{title}</span>
              <span className="mt-1 block text-sm text-muted">{detail}</span>
            </span>
            <span aria-hidden="true" className="text-ocean">
              ↗
            </span>
          </a>
        ))}
      </nav>
      <p className="mt-8 text-sm text-muted">
        Campinas, SP ·{" "}
        {pt ? "Português e inglês fluente" : "Portuguese and fluent English"}
      </p>
    </section>
  );
}
function Footer({ lang }: { lang: Locale }) {
  const c = copy[lang];
  return (
    <footer className="border-t border-line screen-only">
      <section className="shell py-20">
        <p className="label text-ocean">
          {lang === "pt" ? "Próximo passo" : "Next step"}
        </p>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-9">
          <div>
            <h2 className="section-title max-w-2xl">{c.contact}</h2>
            <p className="mt-5 text-muted">{c.contactText}</p>
          </div>
          <a className="btn" href={`mailto:${links.email}`}>
            {c.contactCta} ↗
          </a>
        </div>
      </section>
      <div className="shell flex flex-wrap items-center justify-between gap-7 border-t border-line py-8">
        <p className="text-sm text-muted">
          © {new Date().getUTCFullYear()} Bruno Bisogni{" "}
          <span className="mx-2">/</span> {c.footer}
        </p>
        <nav
          aria-label={
            lang === "pt" ? "Redes e contato" : "Social links and contact"
          }
          className="flex flex-wrap gap-6 text-sm font-semibold"
        >
          <a href={links.linkedin}>LinkedIn ↗</a>
          <a href={links.github}>GitHub ↗</a>
          <a href={links.instagram}>Instagram ↗</a>
          <a href={url(lang, "links")}>
            {lang === "pt" ? "Todos os links" : "All links"} ↗
          </a>
          <a href={links.source}>{c.source} ↗</a>
        </nav>
      </div>
    </footer>
  );
}
export default async function PortfolioPage({ params }: PageParams) {
  const { lang, section, study } = resolve((await params).route);
  const c = copy[lang];
  return (
    <>
      <a className="skip-link screen-only" href="#content">
        {c.skip}
      </a>
      <Header lang={lang} section={section} study={study} />
      <main id="content">
        {study ? (
          <CasePage lang={lang} study={study} />
        ) : section === "home" ? (
          <Home lang={lang} />
        ) : section === "projects" ? (
          <Projects lang={lang} />
        ) : section === "resume" ? (
          <Resume lang={lang} />
        ) : section === "press" ? (
          <Press lang={lang} />
        ) : section === "links" ? (
          <LinkHub lang={lang} />
        ) : section === "data" ? (
          <Data lang={lang} />
        ) : (
          <Freelance lang={lang} />
        )}
      </main>
      <Footer lang={lang} />
    </>
  );
}
