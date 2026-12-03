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
import {
  narrative,
  educationTracks,
  recognitions,
  projectIdentity,
} from "../narrative";
import { DemoExperience, type DemoId } from "../demos";
const demoIds = ["periscopio", "iris", "radar"] as const;
const demoUrl = (lang: Locale, id: string) => `${base}/${lang}/demo/${id}/`;

const site = "https://brunodevoceanoazul.github.io/portfolio";
type PageParams = { params: Promise<{ route?: string[] }> };
function resolve(route: string[] = []) {
  const [language = "pt", segment = "", id] = route;
  if (language !== "pt" && language !== "en") notFound();
  const lang: Locale = language;
  if (segment === "demo" && route.length === 3 && demoIds.some((x) => x === id))
    return {
      lang,
      section: "demos" as Section,
      study: undefined,
      demoId: id as DemoId,
    };
  if (segment === "cases" && route.length === 3) {
    const study = cases[lang].find((item) => item.id === id);
    if (!study) notFound();
    return { lang, section: "projects" as Section, study, demoId: undefined };
  }
  if (route.length > 2) notFound();
  const section = (Object.keys(sections[lang]) as Section[]).find(
    (key) => sections[lang][key] === segment,
  );
  if (!section) notFound();
  return { lang, section, study: undefined, demoId: undefined };
}
export function generateStaticParams() {
  return [
    { route: [] },
    ...(["pt", "en"] as const).flatMap((lang) => [
      ...Object.values(sections[lang]).map((s) => ({
        route: s ? [lang, s] : [lang],
      })),
      ...cases[lang].map((item) => ({ route: [lang, "cases", item.id] })),
      ...demoIds.map((id) => ({ route: [lang, "demo", id] })),
    ]),
  ];
}
export async function generateMetadata({
  params,
}: PageParams): Promise<Metadata> {
  const { lang, section, study, demoId } = resolve((await params).route);
  const c = copy[lang];
  const title = demoId
    ? `${cases[lang].find((x) => x.id === demoId)!.client} · ${lang === "pt" ? "Demonstração navegável" : "Interactive demonstration"} | Bruno Bisogni`
    : study
      ? `${study.client} — ${study.title} | Bruno Bisogni`
      : section === "home"
        ? `Bruno Bisogni · ${c.eyebrow}`
        : `${c.nav[section]} · Bruno Bisogni`;
  const description =
    study?.intro ||
    (demoId
      ? lang === "pt"
        ? `Explore ${cases[lang].find((x) => x.id === demoId)!.client} em uma demonstração independente com dados fictícios. Conheça os fluxos e a contribuição técnica de Bruno Bisogni.`
        : `Explore ${cases[lang].find((x) => x.id === demoId)!.client} through an independent demonstration with synthetic data and learn about Bruno Bisogni's engineering contribution.`
      : section === "journey"
        ? narrative[lang].introduction
        : section === "education"
          ? narrative[lang].educationIntro
          : section === "resume"
            ? resume[lang].summary
            : section === "projects"
              ? c.caseIntro
              : c.intro);
  const routeFor = (language: Locale) =>
    demoId
      ? `/${language}/demo/${demoId}/`
      : study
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
        { url: site + "/images/bruno-palestra.png", alt: "Bruno Bisogni" },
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
  demoId,
}: {
  lang: Locale;
  section: Section;
  study?: CaseStudy;
  demoId?: DemoId;
}) {
  const c = copy[lang];
  const nav = [
    "projects",
    "journey",
    "education",
    "resume",
    "freelance",
  ] as const;
  return (
    <header className="site-header screen-only">
      <div className="shell flex min-h-22 items-center justify-between gap-4">
        <a
          className="flex items-center gap-3 font-bold tracking-tight"
          href={url(lang)}
        >
          <img
            className="brand-symbol"
            src={asset("favicon.svg")}
            width="44"
            height="44"
            alt=""
          />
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
                  demoId
                    ? demoUrl(language, demoId)
                    : study
                      ? caseUrl(language, study.id)
                      : url(language, section)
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
  const identity = projectIdentity[study.id];
  return (
    <div
      className={`project-visual project-${study.id} ${large ? "project-visual-large" : ""}`}
      style={{ background: identity?.background || "#e7dcc9" }}
    >
      {identity?.image ? (
        <img
          src={asset(identity.image)}
          alt={study.client}
          width="500"
          height="280"
          loading="lazy"
        />
      ) : (
        <span className="project-wordmark">
          {identity?.name || study.client}
        </span>
      )}
      {study.id === "hivium" && (
        <img
          className="socio-secondary-logo"
          src={asset("projects/socio-tabuleiro.png")}
          alt="Sócio do Tabuleiro"
          width="200"
          height="240"
          loading="lazy"
        />
      )}
    </div>
  );
}
function StudyCard({ study, lang }: { study: CaseStudy; lang: Locale }) {
  const hasDemo = demoIds.some((x) => x === study.id);
  return (
    <article className={`product-card product-card-${study.id}`}>
      <a
        href={caseUrl(lang, study.id)}
        aria-label={`${lang === "pt" ? "Conhecer" : "Explore"} ${study.client}`}
      >
        <Visual study={study} />
      </a>
      <div className="product-card-copy">
        <p className="label text-ocean">{study.field}</p>
        <h3>
          <a href={caseUrl(lang, study.id)}>{study.client}</a>
        </h3>
        <p>{study.intro}</p>
        <p className="product-period">
          {study.period} · {study.status}
        </p>
        <div className="product-actions">
          {hasDemo && (
            <a className="btn" href={demoUrl(lang, study.id)}>
              {lang === "pt"
                ? "Explorar demonstração"
                : "Explore demonstration"}{" "}
              ↗
            </a>
          )}
          <a className="text-link" href={caseUrl(lang, study.id)}>
            {lang === "pt"
              ? "Decisões e contribuição"
              : "Decisions & contribution"}{" "}
            →
          </a>
        </div>
      </div>
    </article>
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
  const c = copy[lang],
    n = narrative[lang],
    pt = lang === "pt";
  return (
    <>
      <section className="shell green-hero">
        <div className="hero-copy">
          <p className="label text-ocean">
            {pt
              ? "Bruno Bisogni / Tecnologia, produto e pessoas"
              : "Bruno Bisogni / Technology, product and people"}
          </p>
          <h1>
            {c.headline[0]}
            <br />
            {c.headline[1]}
            <br />
            <em>{c.headline[2]}</em>
          </h1>
          <p className="hero-lede">{c.intro}</p>
          <p className="hero-role">
            Tech Lead ·{" "}
            {pt
              ? "Desenvolvedor Full Stack Sênior"
              : "Senior Full Stack Developer"}
          </p>
          <div className="hero-actions">
            <a href={url(lang, "demos")} className="btn">
              {pt ? "Explore os produtos" : "Explore the products"} ↗
            </a>
            <a href={url(lang, "journey")} className="text-link">
              {pt ? "Conheça minha história" : "Read my story"} →
            </a>
          </div>
          <p className="hero-caption">
            Campinas, SP ·{" "}
            {pt
              ? "Português e inglês fluente"
              : "Portuguese and fluent English"}
          </p>
        </div>
        <figure className="hero-photo">
          <img
            src={asset("images/bruno-palestra.png")}
            alt={
              pt
                ? "Bruno Bisogni apresentando uma ideia, com microfone e controle de apresentação"
                : "Bruno Bisogni presenting an idea with a microphone and presentation remote"
            }
            width="3873"
            height="2581"
            fetchPriority="high"
          />
          <figcaption>
            <span>
              {pt
                ? "Engenharia com repertório de negócio."
                : "Engineering with business perspective."}
            </span>
            <span>
              {pt
                ? "Liderança próxima de quem usa."
                : "Leadership close to the people using it."}
            </span>
          </figcaption>
        </figure>
      </section>
      <div className="expertise-ribbon">
        <div className="shell">
          <span>{pt ? "APIs & arquitetura" : "APIs & architecture"}</span>
          <span>Full stack</span>
          <span>{pt ? "Dados & decisões" : "Data & decisions"}</span>
          <span>{pt ? "Liderança técnica" : "Technical leadership"}</span>
        </div>
      </div>
      <section className="shell section-space">
        <div className="section-intro">
          <p className="label text-ocean">
            {pt ? "Ecossistema de projetos" : "Product ecosystem"}
          </p>
          <h2 className="section-title">{c.selected}</h2>
          <p>{c.selectedIntro}</p>
        </div>
        <div className="product-grid">
          {["periscopio", "iris", "radar", "hivium"].map((id) => (
            <StudyCard
              key={id}
              study={cases[lang].find((x) => x.id === id)!}
              lang={lang}
            />
          ))}
        </div>
        <a className="text-link mt-10 inline-flex" href={url(lang, "projects")}>
          {pt
            ? "Ver também Vertem, Like a Bus, Levoo e Food Finder"
            : "Also explore Vertem, Like a Bus, Levoo and Food Finder"}{" "}
          →
        </a>
      </section>
      <section className="story-home">
        <div className="shell story-home-grid">
          <div>
            <p className="label text-ocean">
              {pt
                ? "O fio que conecta minha carreira"
                : "The thread connecting my career"}
            </p>
            <h2 className="section-title mt-5">
              {pt
                ? "Antes do código, existe um contexto."
                : "Before the code, there is a context."}
            </h2>
            <a
              className="text-link mt-8 inline-flex"
              href={url(lang, "journey")}
            >
              {pt ? "Percorra minha trajetória" : "Explore my career journey"} →
            </a>
          </div>
          <div>
            <p className="story-lead">{n.lead}</p>
            <div className="career-thread">
              {n.chapters.map((ch) => (
                <a key={ch.period} href={caseUrl(lang, ch.case)}>
                  <span>{ch.period}</span>
                  <strong>{ch.title}</strong>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="shell section-space human-home">
        <div>
          <p className="label text-ocean">
            {pt
              ? "Engenharia + gestão + escuta"
              : "Engineering + management + listening"}
          </p>
          <h2 className="section-title mt-5">{n.humanTitle}</h2>
        </div>
        <div>
          <p className="text-lg leading-8 text-muted">{n.human}</p>
          <a
            href={url(lang, "education")}
            className="text-link mt-7 inline-flex"
          >
            {pt
              ? "Formação e aprendizado aplicado"
              : "Education and applied learning"}{" "}
            →
          </a>
        </div>
      </section>
      <section className="shell recognition-feature">
        <div>
          <p className="label text-ocean">Hack in Sampa 3 / 2019</p>
          <h2 className="section-title mt-5">
            {pt
              ? "Um protótipo. Uma equipe. Primeiro lugar."
              : "A prototype. A team. First place."}
          </h2>
          <p>
            {pt
              ? "No Like a Bus, conectei backend C# e contagem de pessoas em Python para uma demonstração de lotação de ônibus. A premiação ficou registrada pela TV Câmara SP."
              : "At Like a Bus, I connected a C# backend with Python people counting for a bus-occupancy demonstration. TV Câmara SP documented the team award."}
          </p>
          <div className="product-actions">
            <a href={caseUrl(lang, "like-a-bus")} className="text-link">
              {pt ? "Conhecer a contribuição" : "Explore the contribution"} →
            </a>
            <a href={url(lang, "press")} className="text-link">
              {pt
                ? "Prêmios, matérias e registros"
                : "Awards, reports and records"}{" "}
              ↗
            </a>
          </div>
        </div>
        <div className="award-block">
          <span>01</span>
          <strong>Like a Bus</strong>
          <p>Hack in Sampa 3</p>
          <small>
            {pt ? "Prêmio de equipe · protótipo" : "Team award · prototype"}
          </small>
        </div>
      </section>
      <Ecosystem lang={lang} />
    </>
  );
}
function Journey({ lang }: { lang: Locale }) {
  const n = narrative[lang],
    pt = lang === "pt";
  return (
    <article className="shell pb-24">
      <Heading
        label={pt ? "Minha trajetória" : "My career journey"}
        title={n.title}
        intro={n.introduction}
      />
      <p className="journey-opening">{n.lead}</p>
      <ol className="journey-chapters">
        {n.chapters.map((ch, i) => (
          <li key={ch.period}>
            <div className="journey-date">
              <span>0{i + 1}</span>
              <time>{ch.period}</time>
            </div>
            <div>
              <h2>{ch.title}</h2>
              <p>{ch.text}</p>
              <p className="journey-bridge">{ch.bridge}</p>
              <a href={caseUrl(lang, ch.case)} className="text-link">
                {pt
                  ? "Conecte esse aprendizado a um projeto"
                  : "Connect this lesson to a project"}{" "}
                →
              </a>
            </div>
          </li>
        ))}
      </ol>
      <section className="human-statement">
        <p className="label text-ocean">
          {pt ? "Um repertório em construção" : "An evolving perspective"}
        </p>
        <h2>{n.humanTitle}</h2>
        <p>{n.human}</p>
        <p>{n.leadership}</p>
        <a href={url(lang, "resume")} className="text-link">
          {pt ? "Ver o currículo completo" : "Read the complete résumé"} →
        </a>
      </section>
    </article>
  );
}
function Education({ lang }: { lang: Locale }) {
  const n = narrative[lang],
    pt = lang === "pt";
  return (
    <section className="shell pb-24">
      <Heading
        label={pt ? "Formação e desenvolvimento" : "Education and development"}
        title={n.educationTitle}
        intro={n.educationIntro}
      />
      <div className="education-tracks">
        {educationTracks[lang].map((track, i) => (
          <article key={track.title}>
            <span className="education-number">0{i + 1}</span>
            <div>
              <p className="label text-ocean">{track.period}</p>
              <h2>{track.title}</h2>
              <h3>{track.institution}</h3>
              <p>{track.text}</p>
              <ul>
                {track.links.map(([label, href]) => (
                  <li key={href}>
                    <a className="text-link" href={href}>
                      {label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="formation-footnote">
        <p>
          {pt
            ? "O histórico completo de cursos, com outras formações em tecnologia, marketing, dados e negócio, está disponível no LinkedIn. Aqui a seleção explica como os estudos se conectam à prática."
            : "The complete course history, including other technology, marketing, data and business studies, is available on LinkedIn. This selection explains how learning connects with practice."}
        </p>
        <a
          href="https://www.linkedin.com/in/brunobisogni/details/certifications/"
          className="text-link"
        >
          {pt ? "Consultar os certificados" : "Browse certificates"} ↗
        </a>
      </div>
    </section>
  );
}
function Demonstrations({ lang }: { lang: Locale }) {
  const pt = lang === "pt";
  return (
    <section className="shell pb-24">
      <Heading
        label={pt ? "Experimente os fluxos" : "Explore the workflows"}
        title={
          pt
            ? "Entre no contexto de cada produto."
            : "Step into each product’s context."
        }
        intro={
          pt
            ? "Três demonstrações navegáveis com registros inventados. Explore uma jornada, experimente uma decisão e depois leia o case técnico."
            : "Three interactive demonstrations with invented records. Explore a journey, try a decision and then read the technical case."
        }
      />
      <div className="demo-catalog">
        {demoIds.map((id) => {
          const study = cases[lang].find((x) => x.id === id)!;
          return (
            <article key={id}>
              <Visual study={study} />
              <div>
                <p className="label text-ocean">{study.field}</p>
                <h2>{study.client}</h2>
                <p>
                  {id === "periscopio"
                    ? pt
                      ? "Troque perfis e clientes fictícios, consulte uma fila e acompanhe as etapas de um caso."
                      : "Switch fictional tenants and roles, explore a queue and follow case stages."
                    : id === "iris"
                      ? pt
                        ? "Crie um plano fictício, responda a um check-in e simule uma falha de aviso e sua nova tentativa."
                        : "Create a fictional plan, answer a check-in and simulate a notification failure and retry."
                      : pt
                        ? "Busque empresas inventadas, filtre a carteira e abra um dossiê com a origem da informação."
                        : "Search invented companies, filter a portfolio and open a dossier with data provenance."}
                </p>
                <a className="btn" href={demoUrl(lang, id)}>
                  {pt ? "Abrir demonstração" : "Open demonstration"} ↗
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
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
      {demoIds.some((x) => x === study.id) && (
        <aside className="case-demo-callout">
          <div>
            <p className="label text-ocean">
              {lang === "pt"
                ? "Do contexto à experiência"
                : "From context to experience"}
            </p>
            <h2>
              {lang === "pt"
                ? "Explore um fluxo deste produto."
                : "Explore a workflow from this product."}
            </h2>
            <p>
              {lang === "pt"
                ? "Demonstração independente com dados fictícios e ações locais."
                : "An independent demonstration with fictional data and local interactions."}
            </p>
          </div>
          <a className="btn" href={demoUrl(lang, study.id)}>
            {lang === "pt" ? "Abrir demonstração" : "Open demonstration"} ↗
          </a>
        </aside>
      )}
      {study.id === "periscopio" && (
        <figure className="product-context-image">
          <img
            src={asset("projects/periscopio-escola.png")}
            alt={
              lang === "pt"
                ? "Material institucional do Periscópio sobre saúde mental na escola"
                : "Periscópio institutional artwork about school mental health"
            }
            width="1024"
            height="571"
            loading="lazy"
          />
          <figcaption>
            {lang === "pt"
              ? "Material de apresentação do projeto."
              : "Project presentation artwork."}
          </figcaption>
        </figure>
      )}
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
          <a
            className="btn btn-outline"
            href={asset(`cv/bruno-bisogni-completo-${lang}.pdf`)}
            download
          >
            {lang === "pt"
              ? "Baixar trajetória completa"
              : "Download complete résumé"}{" "}
            ↓
          </a>
          <PrintButton label={c.print} />
        </div>
      </header>
      <p className="max-w-4xl text-lg leading-8 text-muted">{cv.summary}</p>
      <p className="mt-5 text-sm text-muted">
        {lang === "pt"
          ? "Os períodos incluem atuações simultâneas. O currículo público reúne a trajetória completa; o PDF de candidatura é uma seleção de duas páginas."
          : "Some roles overlap. This public résumé covers the complete career; the application PDF is a two-page selection."}
      </p>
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
        <h2>
          {lang === "pt" ? "Liderança comunitária" : "Community leadership"}
        </h2>
        <p>
          {lang === "pt"
            ? "Presidente do Rotaract Campinas Convivência, de julho de 2023 a agosto de 2025. Uma experiência de organização, relações e atuação comunitária que complementa a liderança profissional."
            : "President of Rotaract Campinas Convivência, July 2023 to August 2025. Community organization and relationship-building experience complementing professional leadership."}
        </p>
      </section>
      <section>
        <h2>
          {lang === "pt"
            ? "Projetos premiados em equipe"
            : "Award-winning team projects"}
        </h2>
        <ul>
          {recognitions.map((item) => (
            <li key={item.name}>
              <a href={item.url}>
                {item.name} · {item.award[lang]}
                {item.year ? ` (${item.year})` : ""}
              </a>
            </li>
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
      <section className="recognition-index">
        <h2 className="section-title">{narrative[lang].recognitionTitle}</h2>
        <p>{narrative[lang].recognitionIntro}</p>
        <div className="recognition-grid">
          {recognitions.map((item) => (
            <article key={item.name}>
              <p className="label text-ocean">
                {item.year ||
                  (lang === "pt" ? "Registro no perfil" : "Profile record")}
              </p>
              <h3>{item.name}</h3>
              <strong>{item.award[lang]}</strong>
              <p>{item.description[lang]}</p>
              <a className="text-link" href={item.url}>
                {lang === "pt" ? "Ver registro" : "View record"} ↗
              </a>
            </article>
          ))}
        </div>
      </section>
      <h2 className="section-title mt-20">
        {lang === "pt"
          ? "Matérias e marcos da trajetória"
          : "Press and career milestones"}
      </h2>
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
          src={asset("images/bruno-palestra.png")}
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
            className="group flex items-center justify-between gap-5 rounded-xl border border-line bg-surface p-5 hover:border-ocean"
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
  const { lang, section, study, demoId } = resolve((await params).route);
  const c = copy[lang];
  return (
    <>
      <a className="skip-link screen-only" href="#content">
        {c.skip}
      </a>
      <Header lang={lang} section={section} study={study} demoId={demoId} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["home", "journey", "resume"].includes(section)
              ? "ProfilePage"
              : "WebPage",
            inLanguage: lang === "pt" ? "pt-BR" : "en",
            mainEntity: {
              "@type": "Person",
              name: "Bruno de Araújo Bisogni",
              alternateName: "Bruno Bisogni",
              url: site + `/${lang}/`,
              image: site + "/images/bruno-palestra.png",
              jobTitle: resume[lang].title,
              description: resume[lang].summary,
              sameAs: [links.linkedin, links.github, links.instagram],
              knowsAbout: [
                "Technical leadership",
                "Software architecture",
                "Full stack development",
                "TypeScript",
                "Node.js",
                "React",
                "Next.js",
                "SQL",
                "PostgreSQL",
                "Product development",
                "Consumer analytics",
              ],
              knowsLanguage: ["Portuguese", "English"],
              homeLocation: {
                "@type": "Place",
                name: "Campinas, São Paulo, Brazil",
              },
            },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <main id="content">
        {demoId ? (
          <div className="shell pb-24">
            <Heading
              label={
                lang === "pt"
                  ? "Demonstração navegável"
                  : "Interactive demonstration"
              }
              title={cases[lang].find((x) => x.id === demoId)!.client}
              intro={
                lang === "pt"
                  ? "Experimente um fluxo com dados de exibição."
                  : "Explore a workflow using display data."
              }
            />
            <DemoExperience id={demoId} lang={lang} />
          </div>
        ) : study ? (
          <CasePage lang={lang} study={study} />
        ) : section === "home" ? (
          <Home lang={lang} />
        ) : section === "journey" ? (
          <Journey lang={lang} />
        ) : section === "education" ? (
          <Education lang={lang} />
        ) : section === "demos" ? (
          <Demonstrations lang={lang} />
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
