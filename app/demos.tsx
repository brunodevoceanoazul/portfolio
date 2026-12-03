"use client";
import { useState } from "react";
import { asset, caseUrl, type Locale } from "./portfolio";
export const demoIds = ["periscopio", "iris", "radar"] as const;
export type DemoId = (typeof demoIds)[number];
const names: Record<DemoId, string> = {
  periscopio: "Periscópio",
  iris: "ÍRIS",
  radar: "Radar Jurídico",
};
export function DemoExperience({ id, lang }: { id: DemoId; lang: Locale }) {
  const [version, setVersion] = useState(0);
  const pt = lang === "pt";
  return (
    <section
      className={`demo-experience demo-${id}`}
      aria-label={pt ? "Demonstração navegável" : "Interactive demonstration"}
    >
      <div className="demo-notice">
        <span className="demo-live-dot" />
        <strong>
          {pt
            ? "Demonstração · dados fictícios"
            : "Demonstration · fictional data"}
        </strong>
        <span>
          {pt
            ? "Ações locais; nenhum acesso aos sistemas reais."
            : "Local interactions; no connection to real systems."}
        </span>
      </div>
      <div className="demo-brandbar">
        <div className="demo-product">
          <img
            src={asset(
              id === "periscopio"
                ? "projects/periscopio.webp"
                : id === "iris"
                  ? "projects/iris.png"
                  : "projects/radar.svg",
            )}
            alt={names[id]}
            width="100"
            height="62"
          />
          <span>
            {pt ? "Explore um fluxo do produto" : "Explore a product workflow"}
          </span>
        </div>
        <button
          className="demo-button secondary"
          onClick={() => setVersion((v) => v + 1)}
        >
          {pt ? "Reiniciar demonstração" : "Reset demonstration"} ↺
        </button>
      </div>
      {id === "periscopio" ? (
        <Periscopio key={version} lang={lang} />
      ) : id === "iris" ? (
        <Iris key={version} lang={lang} />
      ) : (
        <Radar key={version} lang={lang} />
      )}
      <div className="demo-footnote">
        <p>
          {pt
            ? "Esta interface foi criada para o portfólio com implementação independente e registros sintéticos. Ela ilustra fluxos e decisões; não é uma cópia conectada ao produto e não comprova seu comportamento em produção."
            : "This independently implemented portfolio interface uses synthetic records. It illustrates workflows and decisions; it is not connected to the product and does not demonstrate production behavior."}
        </p>
        <a href={caseUrl(lang, id)}>
          {pt
            ? "Entenda minha contribuição técnica"
            : "Read about my technical contribution"}{" "}
          ↗
        </a>
      </div>
    </section>
  );
}
function Periscopio({ lang }: { lang: Locale }) {
  const pt = lang === "pt",
    T = (p: string, e: string) => (pt ? p : e);
  const [tab, setTab] = useState("queue"),
    [tenant, setTenant] = useState("A"),
    [role, setRole] = useState("teacher"),
    [selected, setSelected] = useState("DEMO-A01"),
    [step, setStep] = useState(0),
    [message, setMessage] = useState("");
  const stages = pt
    ? [
        "Observação registrada",
        "Avaliação escolar",
        "Encaminhamento",
        "Acompanhamento",
        "Devolutiva",
      ]
    : [
        "Observation recorded",
        "School review",
        "Referral",
        "Follow-up",
        "Feedback",
      ];
  const rows =
    tenant === "A"
      ? [
          [
            "DEMO-A01",
            T("Escola fictícia A", "Fictional school A"),
            stages[step],
          ],
          [
            "DEMO-A02",
            T("Escola fictícia A", "Fictional school A"),
            T("Aguardando revisão", "Awaiting review"),
          ],
        ]
      : [
          [
            "DEMO-B01",
            T("Escola fictícia B", "Fictional school B"),
            T("Aguardando revisão", "Awaiting review"),
          ],
        ];
  function open(code: string) {
    setSelected(code);
    setTab("journey");
    setMessage("");
  }
  const currentStep = tenant === "A" && selected === "DEMO-A01" ? step : 0;
  const canAdvance =
    role === "doctor" &&
    selected === "DEMO-A01" &&
    tenant === "A" &&
    step < stages.length - 1;
  return (
    <div className="demo-workspace">
      <aside className="demo-sidebar">
        <p className="demo-overline">
          {T("Ambiente de exibição", "Display environment")}
        </p>
        <label>
          {T("Cliente fictício", "Fictional tenant")}
          <select
            value={tenant}
            onChange={(e) => {
              setTenant(e.target.value);
              setSelected(e.target.value === "A" ? "DEMO-A01" : "DEMO-B01");
              setTab("queue");
              setMessage("");
            }}
          >
            <option value="A">
              {T("Rede de demonstração A", "Demo network A")}
            </option>
            <option value="B">
              {T("Rede de demonstração B", "Demo network B")}
            </option>
          </select>
        </label>
        <label>
          {T("Ver como", "View as")}
          <select
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setMessage("");
            }}
          >
            <option value="teacher">{T("Professor", "Teacher")}</option>
            <option value="doctor">{T("Médico", "Physician")}</option>
          </select>
        </label>
        <nav aria-label={T("Áreas da demonstração", "Demonstration sections")}>
          {[
            ["queue", T("Fila de acompanhamento", "Follow-up queue")],
            ["journey", T("Jornada do caso", "Case journey")],
            ["indicators", T("Indicadores", "Indicators")],
          ].map(([key, title]) => (
            <button
              key={key}
              aria-pressed={tab === key}
              onClick={() => {
                setTab(key);
                setMessage("");
              }}
            >
              {title}
              <span>↗</span>
            </button>
          ))}
        </nav>
        <p className="demo-side-note">
          {T(
            "Troque o cliente e o perfil para observar a mudança de contexto nesta interface simulada.",
            "Switch tenant and role to explore context changes in this simulated interface.",
          )}
        </p>
      </aside>
      <div className="demo-main">
        <p className="demo-overline">
          {T(
            "Organizar a jornada entre escola e profissionais",
            "Organizing the school-to-professional journey",
          )}
        </p>
        {tab === "queue" ? (
          <>
            <h2>{T("Fila de acompanhamento", "Follow-up queue")}</h2>
            <p>
              {T(
                "Selecione um registro sintético para conhecer as etapas.",
                "Select a synthetic record to explore its stages.",
              )}
            </p>
            <div className="demo-kpis">
              <div>
                <b>{rows.length}</b>
                <span>
                  {T(
                    "registros neste cliente fictício",
                    "records in this fictional tenant",
                  )}
                </span>
              </div>
              <div>
                <b>{tenant}</b>
                <span>{T("contexto selecionado", "selected context")}</span>
              </div>
            </div>
            <div className="demo-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{T("Identificação", "Identifier")}</th>
                    <th>{T("Escola", "School")}</th>
                    <th>{T("Etapa", "Stage")}</th>
                    <th>
                      <span className="sr-only">{T("Ação", "Action")}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([code, school, status]) => (
                    <tr key={code}>
                      <td>
                        <strong>{code}</strong>
                      </td>
                      <td>{school}</td>
                      <td>
                        <span className="demo-status">{status}</span>
                      </td>
                      <td>
                        <button
                          className="demo-text-button"
                          onClick={() => open(code)}
                        >
                          {T("Abrir", "Open")} →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : tab === "journey" ? (
          <>
            <h2>{T("Jornada do caso", "Case journey")}</h2>
            <p>
              {selected} ·{" "}
              {T("registro inteiramente fictício", "entirely fictional record")}
            </p>
            <ol className="demo-steps">
              {stages.map((title, i) => (
                <li
                  key={title}
                  aria-current={i === currentStep ? "step" : undefined}
                  className={i <= currentStep ? "completed" : ""}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {title}
                </li>
              ))}
            </ol>
            <div className="demo-panel">
              <h3>{T("Informação por perfil", "Role-specific information")}</h3>
              <p>
                {T(
                  "Observação escolar de demonstração: acompanhamento da rotina e comunicação entre os participantes.",
                  "Demonstration school observation: routine follow-up and communication among participants.",
                )}
              </p>
              {role === "doctor" ? (
                <div className="demo-restricted">
                  <strong>
                    {T(
                      "Área da equipe de saúde · simulação",
                      "Healthcare-team section · simulation",
                    )}
                  </strong>
                  <p>
                    {T(
                      "Sumário fictício: informações reunidas para revisão do profissional. Nenhum laudo, diagnóstico ou dado de uma pessoa real é utilizado.",
                      "Fictional summary: information gathered for professional review. No real report, diagnosis or personal record is used.",
                    )}
                  </p>
                </div>
              ) : (
                <div className="demo-lock">
                  {T(
                    "Detalhes da equipe de saúde não são exibidos ao perfil Professor nesta simulação.",
                    "Healthcare-team details are hidden from the Teacher role in this simulation.",
                  )}
                </div>
              )}
              <button
                className="demo-button"
                disabled={!canAdvance}
                onClick={() => {
                  if (!canAdvance) return;
                  setStep((s) => s + 1);
                  setMessage(
                    T(
                      "Etapa atualizada somente nesta demonstração.",
                      "Stage updated only in this demonstration.",
                    ),
                  );
                }}
              >
                {T("Avançar etapa simulada", "Advance simulated stage")}
              </button>
              {!canAdvance && (
                <p className="demo-help">
                  {step === 4
                    ? T(
                        "O fluxo demonstrativo foi concluído.",
                        "The demonstration workflow is complete.",
                      )
                    : T(
                        "Para experimentar a transição, selecione o perfil Médico e o registro DEMO-A01 da rede A.",
                        "To try a transition, select Physician and DEMO-A01 in network A.",
                      )}
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <h2>
              {T("Indicadores da demonstração", "Demonstration indicators")}
            </h2>
            <p>
              {T(
                "Contagem derivada dos registros fictícios exibidos, sem resultados clínicos ou métricas reais.",
                "Counts derived from displayed fictional records, without clinical outcomes or real metrics.",
              )}
            </p>
            <div className="demo-kpis">
              <div>
                <b>{rows.length}</b>
                <span>{T("registros visíveis", "visible records")}</span>
              </div>
              <div>
                <b>
                  {role === "doctor"
                    ? T("Médico", "Physician")
                    : T("Professor", "Teacher")}
                </b>
                <span>{T("perfil selecionado", "selected role")}</span>
              </div>
            </div>
            <div className="demo-panel">
              <h3>
                {T("Contexto antes do indicador", "Context before the metric")}
              </h3>
              <p>
                {T(
                  "A seleção do cliente e do papel muda o contexto da leitura. O case técnico explica como autorização e persistência foram trabalhadas no projeto original.",
                  "Tenant and role selections change the reading context. The technical case explains authorization and persistence work in the original project.",
                )}
              </p>
            </div>
          </>
        )}
        <p className="demo-feedback" role="status">
          {message}
        </p>
      </div>
    </div>
  );
}
function Iris({ lang }: { lang: Locale }) {
  const pt = lang === "pt",
    T = (p: string, e: string) => (pt ? p : e);
  const [tab, setTab] = useState("plan"),
    [plan, setPlan] = useState(false),
    [contact, setContact] = useState(true),
    [interval, setInterval] = useState("30"),
    [state, setState] = useState<"active" | "alert" | "closed">("active"),
    [pending, setPending] = useState(false),
    [delivery, setDelivery] = useState<
      "none" | "queued" | "failed" | "delivered"
    >("none"),
    [events, setEvents] = useState<string[]>([]),
    [error, setError] = useState("");
  function record(p: string, e: string) {
    setEvents((v) => [T(p, e), ...v]);
  }
  function start(e: React.FormEvent) {
    e.preventDefault();
    if (!contact) {
      setError(
        T(
          "Selecione o contato fictício para iniciar a simulação.",
          "Select the fictional contact to start the simulation.",
        ),
      );
      return;
    }
    setPlan(true);
    setError("");
    record("Plano fictício criado.", "Fictional plan created.");
  }
  return (
    <div className="demo-workspace">
      <aside className="demo-sidebar">
        <p className="demo-overline">
          {T("Acordos de cuidado entre amigas", "A shared plan among friends")}
        </p>
        <nav aria-label={T("Áreas da demonstração", "Demonstration sections")}>
          {[
            ["plan", T("Plano de encontro", "Meeting plan")],
            ["network", T("Rede de confiança", "Trusted contacts")],
            ["events", T("Linha de eventos", "Event timeline")],
          ].map(([key, title]) => (
            <button
              key={key}
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
            >
              {title}
              <span>↗</span>
            </button>
          ))}
        </nav>
        <p className="demo-side-note">
          {T(
            "Não envia mensagens, não monitora localização e não aciona serviços de emergência.",
            "No messages, location tracking or emergency-service actions.",
          )}
        </p>
      </aside>
      <div className="demo-main">
        <p className="demo-overline">
          Date safety / {T("interface de exibição", "display interface")}
        </p>
        {tab === "network" ? (
          <>
            <h2>{T("Rede de confiança", "Trusted contacts")}</h2>
            <div className="demo-panel">
              <h3>{T("Contato fictício A", "Fictional contact A")}</h3>
              <p>
                {T(
                  "Este contato existe apenas na demonstração. Não há número de telefone nem endereço de e-mail associado.",
                  "This contact exists only in the demonstration. No phone number or email address is associated.",
                )}
              </p>
              <label className="demo-checkbox">
                <input
                  type="checkbox"
                  checked={contact}
                  onChange={(e) => setContact(e.target.checked)}
                />
                {T(
                  "Incluir no plano demonstrativo",
                  "Include in the demonstration plan",
                )}
              </label>
            </div>
          </>
        ) : tab === "events" ? (
          <>
            <h2>{T("Linha de eventos", "Event timeline")}</h2>
            <p>
              {T(
                "Cada ação deixa um registro visível nesta sessão local.",
                "Each action leaves a visible entry in this local session.",
              )}
            </p>
            <ol className="demo-event-log">
              {events.length ? (
                events.map((x, i) => (
                  <li key={i}>
                    <span>{String(events.length - i).padStart(2, "0")}</span>
                    {x}
                  </li>
                ))
              ) : (
                <li>
                  {T(
                    "Nenhum evento. Crie um plano fictício para começar.",
                    "No events yet. Create a fictional plan to begin.",
                  )}
                </li>
              )}
            </ol>
          </>
        ) : !plan ? (
          <>
            <h2>
              {T(
                "Um plano combinado. Uma rede por perto.",
                "A shared plan. Trusted people nearby.",
              )}
            </h2>
            <p>
              {T(
                "Conheça o fluxo com informações já preparadas para exibição.",
                "Explore the workflow using prepared display information.",
              )}
            </p>
            <form className="demo-panel demo-form" onSubmit={start}>
              <label>
                {T("Encontro fictício", "Fictional meeting")}
                <input
                  value={T("Encontro de demonstração", "Demonstration meeting")}
                  readOnly
                />
              </label>
              <label>
                {T("Local fictício", "Fictional place")}
                <input
                  value={T("Café de demonstração", "Demonstration café")}
                  readOnly
                />
              </label>
              <label>
                {T(
                  "Intervalo ilustrativo de check-in",
                  "Illustrative check-in interval",
                )}
                <select
                  value={interval}
                  onChange={(e) => setInterval(e.target.value)}
                >
                  <option value="15">15 min</option>
                  <option value="30">30 min</option>
                  <option value="60">60 min</option>
                </select>
              </label>
              <label className="demo-checkbox">
                <input
                  type="checkbox"
                  checked={contact}
                  onChange={(e) => setContact(e.target.checked)}
                />
                {T(
                  "Contato fictício A na rede",
                  "Fictional contact A included",
                )}
              </label>
              {error && (
                <p className="demo-error" role="alert">
                  {error}
                </p>
              )}
              <button type="submit" className="demo-button">
                {T("Criar plano fictício", "Create fictional plan")} →
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="demo-heading-row">
              <h2>{T("Plano de demonstração", "Demonstration plan")}</h2>
              <span
                className={`demo-status ${state === "alert" ? "warning" : ""}`}
              >
                {state === "closed"
                  ? T("Encerrado", "Closed")
                  : state === "alert"
                    ? T("Alerta simulado", "Simulated alert")
                    : T("Ativo", "Active")}
              </span>
            </div>
            <p>
              {T("Café de demonstração", "Demonstration café")} · Check-in:{" "}
              {interval} min · {T("Contato fictício A", "Fictional contact A")}
            </p>
            <div className="demo-panel">
              <h3>
                {pending
                  ? T("Tudo bem por aí?", "Are you doing okay?")
                  : state === "closed"
                    ? T(
                        "Plano encerrado nesta sessão",
                        "Plan closed in this session",
                      )
                    : T("Acompanhe o fluxo", "Explore the workflow")}
              </h3>
              <p>
                {T(
                  "Use os botões para simular o tempo e as respostas, sem esperar um relógio real.",
                  "Use the buttons to simulate timing and responses without waiting for real time.",
                )}
              </p>
              <div className="demo-actions">
                <button
                  className="demo-button secondary"
                  disabled={state === "closed" || pending}
                  onClick={() => {
                    setPending(true);
                    record(
                      "Check-in apresentado na demonstração.",
                      "Check-in shown in the demonstration.",
                    );
                  }}
                >
                  {T("Simular check-in", "Simulate check-in")}
                </button>
                <button
                  className="demo-button"
                  disabled={!pending || state === "closed"}
                  onClick={() => {
                    setPending(false);
                    setState("active");
                    record(
                      "Resposta “Estou bem” registrada localmente.",
                      "“I am okay” response recorded locally.",
                    );
                  }}
                >
                  {T("Estou bem", "I am okay")}
                </button>
                <button
                  className="demo-button secondary"
                  disabled={!pending || state === "closed"}
                  onClick={() => {
                    setPending(false);
                    setState("alert");
                    setDelivery("queued");
                    record(
                      "Ausência de resposta: aviso fictício enfileirado.",
                      "No response: fictional notification queued.",
                    );
                  }}
                >
                  {T("Simular falta de resposta", "Simulate no response")}
                </button>
                <button
                  className="demo-button secondary"
                  disabled={state === "closed"}
                  onClick={() => {
                    setState("closed");
                    setPending(false);
                    setDelivery("none");
                    record(
                      "Plano fictício encerrado.",
                      "Fictional plan closed.",
                    );
                  }}
                >
                  {T("Encerrar plano", "Close plan")}
                </button>
              </div>
            </div>
            {delivery !== "none" && (
              <div className="demo-panel">
                <h3>
                  {T(
                    "Tentativa de aviso · simulação",
                    "Notification attempt · simulation",
                  )}
                </h3>
                <p>
                  {delivery === "queued"
                    ? T(
                        "Na fila fictícia. Nenhuma mensagem foi enviada.",
                        "In the fictional queue. No message has been sent.",
                      )
                    : delivery === "failed"
                      ? T(
                          "Falha simulada. Experimente uma nova tentativa.",
                          "Simulated failure. Try a retry.",
                        )
                      : T(
                          "Entrega simulada registrada nesta interface.",
                          "Simulated delivery recorded in this interface.",
                        )}
                </p>
                <div className="demo-actions">
                  <button
                    className="demo-button secondary"
                    disabled={delivery === "delivered"}
                    onClick={() => {
                      setDelivery("failed");
                      record(
                        "Falha de entrega simulada.",
                        "Simulated delivery failure.",
                      );
                    }}
                  >
                    {T("Simular falha", "Simulate failure")}
                  </button>
                  <button
                    className="demo-button"
                    disabled={delivery !== "failed"}
                    onClick={() => {
                      setDelivery("delivered");
                      record(
                        "Nova tentativa: entrega fictícia concluída.",
                        "Retry: fictional delivery completed.",
                      );
                    }}
                  >
                    {T("Tentar novamente", "Retry")}
                  </button>
                </div>
              </div>
            )}
            <p role="status" className="demo-feedback">
              {events[0]}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
const firms = [
  {
    id: "DEMO-ORG-A",
    pt: "Empresa Aurora · fictícia",
    en: "Aurora Company · fictional",
  },
  {
    id: "DEMO-ORG-B",
    pt: "Empresa Horizonte · fictícia",
    en: "Horizonte Company · fictional",
  },
];
const lawsuits = [
  {
    id: "DEMO-001",
    firm: "DEMO-ORG-A",
    subject: ["Contrato comercial", "Commercial contract"],
    status: "open",
    value: 12500,
  },
  {
    id: "DEMO-002",
    firm: "DEMO-ORG-A",
    subject: ["Relação de consumo", "Consumer relationship"],
    status: "closed",
    value: null,
  },
  {
    id: "DEMO-003",
    firm: "DEMO-ORG-B",
    subject: ["Prestação de serviço", "Service agreement"],
    status: "open",
    value: 8400,
  },
];
function Radar({ lang }: { lang: Locale }) {
  const pt = lang === "pt",
    T = (p: string, e: string) => (pt ? p : e);
  const [tab, setTab] = useState("portfolio"),
    [query, setQuery] = useState(""),
    [firm, setFirm] = useState("DEMO-ORG-A"),
    [filter, setFilter] = useState("all"),
    [selected, setSelected] = useState("DEMO-001");
  const rows = lawsuits.filter(
      (x) => x.firm === firm && (filter === "all" || x.status === filter),
    ),
    detail = lawsuits.find((x) => x.id === selected)!,
    company = firms.find((x) => x.id === firm)!;
  const cash = (n: number | null) =>
    n === null
      ? T("Não informado", "Not provided")
      : new Intl.NumberFormat(pt ? "pt-BR" : "en-US", {
          style: "currency",
          currency: "BRL",
        }).format(n);
  return (
    <div className="demo-workspace">
      <aside className="demo-sidebar">
        <p className="demo-overline">
          {T("Informação com procedência", "Information with provenance")}
        </p>
        <nav aria-label={T("Áreas da demonstração", "Demonstration sections")}>
          {[
            ["portfolio", T("Carteira fictícia", "Fictional portfolio")],
            ["dossier", T("Dossiê de exibição", "Display dossier")],
            ["flow", T("Fluxo da informação", "Information flow")],
          ].map(([key, title]) => (
            <button
              key={key}
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
            >
              {title}
              <span>↗</span>
            </button>
          ))}
        </nav>
        <p className="demo-side-note">
          {T(
            "Empresas e processos inventados. Sem consulta a CPF/CNPJ, tribunais ou provedores.",
            "Invented companies and cases. No personal/business-ID, court or provider lookups.",
          )}
        </p>
      </aside>
      <div className="demo-main">
        <p className="demo-overline">
          {T("Consulta, filtro e contexto", "Lookup, filtering and context")}
        </p>
        {tab === "flow" ? (
          <>
            <h2>{T("Da fonte à leitura", "From source to understanding")}</h2>
            <ol className="demo-steps">
              <li className="completed">
                <span>01</span>
                {T("Fonte de demonstração", "Demonstration source")}
              </li>
              <li className="completed">
                <span>02</span>
                {T("Dados normalizados", "Normalized data")}
              </li>
              <li className="completed">
                <span>03</span>
                {T("Carteira filtrada", "Filtered portfolio")}
              </li>
              <li className="completed">
                <span>04</span>
                {T("Dossiê com procedência", "Dossier with provenance")}
              </li>
            </ol>
            <div className="demo-panel">
              <h3>
                {T(
                  "Ausência de informação não é zero",
                  "Missing information is not zero",
                )}
              </h3>
              <p>
                {T(
                  "Um valor ausente é exibido como “Não informado”. Os registros mostram a origem e o contexto da consulta. No projeto, contratos de provedores ajudam a organizar fontes diferentes; aqui, toda a base foi inventada para exibição.",
                  "A missing value is shown as “Not provided.” Records show source and lookup context. In the project, provider contracts organize different sources; here, the entire dataset was invented for display.",
                )}
              </p>
            </div>
          </>
        ) : tab === "dossier" ? (
          <>
            <h2>{T("Dossiê de exibição", "Display dossier")}</h2>
            <p>
              {detail.id} ·{" "}
              {T(
                "identificador sem correspondência real",
                "identifier without a real-world counterpart",
              )}
            </p>
            <dl className="demo-detail">
              <div>
                <dt>{T("Assunto", "Subject")}</dt>
                <dd>{detail.subject[pt ? 0 : 1]}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>
                  {detail.status === "open"
                    ? T("Em andamento", "Open")
                    : T("Encerrado", "Closed")}
                </dd>
              </div>
              <div>
                <dt>{T("Valor fictício", "Fictional amount")}</dt>
                <dd>{cash(detail.value)}</dd>
              </div>
              <div>
                <dt>{T("Origem", "Source")}</dt>
                <dd>
                  {T(
                    "Base sintética do portfólio",
                    "Synthetic portfolio dataset",
                  )}
                </dd>
              </div>
            </dl>
            <div className="demo-panel">
              <h3>
                {T("Movimentação de demonstração", "Demonstration event")}
              </h3>
              <p>
                {T(
                  "Registro fictício preparado para ilustrar a navegação entre carteira, detalhe e origem da informação. Não representa processo judicial, conclusão jurídica ou avaliação de pessoa/empresa real.",
                  "A fictional entry illustrating navigation between a portfolio, detail view and data source. It does not represent a real lawsuit, legal conclusion or assessment of a real person/company.",
                )}
              </p>
            </div>
            <button
              className="demo-button secondary"
              onClick={() => setTab("portfolio")}
            >
              ← {T("Voltar à carteira", "Back to portfolio")}
            </button>
          </>
        ) : (
          <>
            <h2>{T("Carteira fictícia", "Fictional portfolio")}</h2>
            <label className="demo-search-label">
              {T("Buscar empresa fictícia", "Search fictional company")}
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={T("Aurora ou Horizonte", "Aurora or Horizonte")}
              />
            </label>
            <div className="demo-firms">
              {firms
                .filter((f) =>
                  (pt ? f.pt : f.en)
                    .toLowerCase()
                    .includes(query.toLowerCase()),
                )
                .map((f) => (
                  <button
                    key={f.id}
                    aria-pressed={firm === f.id}
                    onClick={() => {
                      setFirm(f.id);
                      setSelected(lawsuits.find((x) => x.firm === f.id)!.id);
                      setFilter("all");
                    }}
                  >
                    {pt ? f.pt : f.en}
                  </button>
                ))}
              {!firms.some((f) =>
                (pt ? f.pt : f.en).toLowerCase().includes(query.toLowerCase()),
              ) && (
                <p role="status">
                  {T(
                    "Nenhuma empresa fictícia encontrada. Experimente Aurora ou Horizonte.",
                    "No fictional company found. Try Aurora or Horizonte.",
                  )}
                </p>
              )}
            </div>
            <div className="demo-kpis">
              <div>
                <b>{lawsuits.filter((x) => x.firm === firm).length}</b>
                <span>
                  {T(
                    "registros fictícios na carteira",
                    "fictional portfolio records",
                  )}
                </span>
              </div>
              <div>
                <b>
                  {
                    lawsuits.filter(
                      (x) => x.firm === firm && x.status === "open",
                    ).length
                  }
                </b>
                <span>{T("em andamento", "open")}</span>
              </div>
            </div>
            <div className="demo-heading-row">
              <h3>{pt ? company.pt : company.en}</h3>
              <label>
                {T("Filtrar por status", "Filter by status")}
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">{T("Todos", "All")}</option>
                  <option value="open">{T("Em andamento", "Open")}</option>
                  <option value="closed">{T("Encerrados", "Closed")}</option>
                </select>
              </label>
            </div>
            <div className="demo-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>{T("Registro", "Record")}</th>
                    <th>{T("Assunto", "Subject")}</th>
                    <th>{T("Valor fictício", "Fictional amount")}</th>
                    <th>{T("Ação", "Action")}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((x) => (
                    <tr key={x.id}>
                      <td>{x.id}</td>
                      <td>{x.subject[pt ? 0 : 1]}</td>
                      <td>{cash(x.value)}</td>
                      <td>
                        <button
                          className="demo-text-button"
                          onClick={() => {
                            setSelected(x.id);
                            setTab("dossier");
                          }}
                        >
                          {T("Ver dossiê", "View dossier")} →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!rows.length && (
                <p className="demo-empty" role="status">
                  {T(
                    "Nenhum registro fictício neste filtro.",
                    "No fictional records match this filter.",
                  )}
                </p>
              )}
            </div>
            <p className="demo-help">
              {T(
                "Origem: base sintética do portfólio. Totais calculados sobre estes registros fictícios.",
                "Source: synthetic portfolio dataset. Totals are calculated from these fictional records.",
              )}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
