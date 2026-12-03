import type { Locale } from "./portfolio";
export interface ProjectEvolution {
  phases: { title: string; detail: string }[];
  origin?: { text: string; url: string };
}
const origin =
  "https://www.who.int/news-room/feature-stories/detail/tackling-the-harmful-effects-of-alcohol--locally-in-the-city-of-tarum---brazil";
export const evolution: Record<
  Locale,
  Record<string, ProjectEvolution | undefined>
> = {
  pt: {
    iris: {
      phases: [
        {
          title: "Origem: organizar evidências",
          detail:
            "Concebi uma solução para ajudar advogadas e promotoras a organizar e analisar grandes volumes de conversas e prints em casos de violência contra mulheres.",
        },
        {
          title: "Prova de conceito com a DreamSquad",
          detail:
            "A DreamSquad desenvolveu a POC de IA e a infraestrutura AWS a partir do escopo discutido. A entrega documenta análise multimodal assíncrona e recuperação de referências legais; essa implementação é atribuída à equipe parceira.",
        },
        {
          title: "Mudança de foco para date safety",
          detail:
            "Observei uma prática já presente em grupos de amigas: compartilhar o encontro e combinar horários para dar notícias. Em conjunto com Renan, transformei esse comportamento em plano de encontro, check-ins e avisos aos contatos de confiança. A frente de background check foi abandonada.",
        },
        {
          title: "Evolução orientada por pesquisa",
          detail:
            "Uma pesquisa online e presencial com mais de 50 mulheres, segundo meu levantamento, apoiou a evolução do produto. A ampliação para planos de acompanhamento de famílias e pessoas idosas é uma direção futura, ainda não apresentada como entrega.",
        },
      ],
    },
    periscopio: {
      phases: [
        {
          title: "Do programa ao protótipo",
          detail:
            "Parti da metodologia documentada do programa e construí uma primeira versão em Lovable para discutir os fluxos com a coordenação.",
        },
        {
          title: "Primeira versão funcional · março de 2025",
          detail:
            "Desenvolvi uma versão intermediária com NestJS, Next.js e Firebase, incluindo uma visualização inicial de indicadores em mapa de calor.",
        },
        {
          title: "Realinhamento e reconstrução · set.–out. de 2026",
          detail:
            "Após uma etapa de implementação com uma software house, realinhei o escopo com a coordenação e reconstruí o núcleo da aplicação para a nova entrega.",
        },
        {
          title: "Preparação do piloto",
          detail:
            "A versão atual reúne formulários profissionais, persistência e BI e está em preparação para validação em campo. A autenticação Neon/Better Auth foi integrada e testada na aplicação. A integração com Grafana segue em desenvolvimento. O assistente de BI/RAG permanece em validação.",
        },
      ],
      origin: {
        text: "A OMS descreve o programa original em Tarumã, iniciado em 2007. Essa referência contextualiza a metodologia; não é uma avaliação do software atual.",
        url: origin,
      },
    },
  },
  en: {
    iris: {
      phases: [
        {
          title: "Origin: organizing evidence",
          detail:
            "I conceived a solution to help lawyers and prosecutors organize and analyze large volumes of conversations and screenshots in cases involving violence against women.",
        },
        {
          title: "Proof of concept with DreamSquad",
          detail:
            "DreamSquad developed the AI POC and AWS infrastructure from the discussed scope. Its documented delivery includes asynchronous multimodal analysis and legal-reference retrieval; implementation is credited to the partner team.",
        },
        {
          title: "Pivot to date safety",
          detail:
            "I observed an existing practice in groups of friends: sharing meeting details and agreeing on times to check in. Together with Renan, I translated that behavior into meeting plans, check-ins, and trusted-contact notifications. The background-check offering was discontinued.",
        },
        {
          title: "Research-informed evolution",
          detail:
            "Online and in-person research involving more than 50 women, according to my records, supported product evolution. Expanding into family and older-adult support plans is a future direction, not a delivered capability.",
        },
      ],
    },
    periscopio: {
      phases: [
        {
          title: "From program to prototype",
          detail:
            "I started from the documented program methodology and built an initial Lovable prototype to discuss workflows with the program coordinator.",
        },
        {
          title: "First functional version · March 2025",
          detail:
            "I developed an intermediate NestJS, Next.js, and Firebase version, including an initial heatmap visualization of indicators.",
        },
        {
          title: "Scope alignment and rebuild · Sep–Oct 2026",
          detail:
            "Following an implementation phase with a software company, I realigned scope with the coordinator and rebuilt the application core for the next delivery.",
        },
        {
          title: "Pilot preparation",
          detail:
            "The current version combines professional forms, persistence, and BI and is being prepared for field validation. Neon/Better Auth authentication has been integrated and tested in the application. Grafana integration remains in development. The BI/RAG assistant remains under validation.",
        },
      ],
      origin: {
        text: "WHO describes the original Tarumã program, launched in 2007. This reference provides methodological context; it does not assess the current software.",
        url: origin,
      },
    },
  },
};
