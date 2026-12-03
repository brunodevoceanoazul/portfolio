export type Locale = "pt" | "en";
export type Section =
  | "home"
  | "projects"
  | "data"
  | "freelance"
  | "press"
  | "resume"
  | "links"
  | "journey"
  | "education"
  | "demos";
export const sections: Record<Locale, Record<Section, string>> = {
  pt: {
    home: "",
    projects: "projetos",
    data: "dados",
    freelance: "freelance",
    press: "clipping",
    resume: "curriculo",
    links: "links",
    journey: "trajetoria",
    education: "formacao",
    demos: "demonstracoes",
  },
  en: {
    home: "",
    projects: "projects",
    data: "data",
    freelance: "freelance",
    press: "press",
    resume: "resume",
    links: "links",
    journey: "journey",
    education: "education",
    demos: "demonstrations",
  },
};
export const links = {
  github: "https://github.com/brunodevoceanoazul",
  source: "https://github.com/brunodevoceanoazul/portfolio",
  linkedin: "https://www.linkedin.com/in/brunobisogni/",
  instagram: "https://www.instagram.com/brunobisogni2/",
  email: "bruno@oceanoazul.dev.br",
  oceano: "https://oceanoazul.dev.br/",
};
export const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (file: string) => `${base}/${file}`;
export function url(lang: Locale, section: Section = "home") {
  const segment = sections[lang][section];
  return `${base}/${lang}/${segment ? segment + "/" : ""}`;
}
export const caseUrl = (lang: Locale, id: string) =>
  `${base}/${lang}/cases/${id}/`;
export interface CaseStudy {
  id: string;
  client: string;
  field: string;
  title: string;
  intro: string;
  role: string;
  period: string;
  status: string;
  kind: "professional" | "evolving";
  stack: string[];
  problem: string;
  contribution: string[];
  decisions: string[];
  learning: string[];
  outcome: string;
  source: { label: string; url: string };
  visual: "data" | "integration" | "workflow" | "network";
  references?: { label: string; url: string }[];
}
const professional = "https://www.linkedin.com/in/brunobisogni/";
export const cases: Record<Locale, CaseStudy[]> = {
  pt: [
    {
      id: "wtime",
      client: "w/time · projetos com a Vertem",
      field: "Customer Insights · Fidelidade & cashback",
      title: "Transformar padrões de consumo em jornadas de fidelidade.",
      intro:
        "Na w/time, integrei equipes em projetos com a Vertem para La Moda, BASF/Conecta.ag e Aliansce Sonae, conectando análise de consumo, personas e regras de benefícios às decisões de produto.",
      role: "Analista sênior de Customer Insights",
      period: "2022 — 2023",
      status: "Experiência profissional",
      kind: "professional",
      stack: ["SQL", "Google BigQuery", "Power BI", "Customer Insights", "BI"],
      problem:
        "Entender quem consome, como compra e quais benefícios fazem sentido para cada público, traduzindo dados em jornadas de fidelidade e critérios de premiação.",
      contribution: [
        "La Moda: participei com o time da Vertem da criação de planos de benefícios e cashback, avaliação de perfis, levantamento de personas com BI e desenho das jornadas de consumo e de ganhos a partir das compras.",
        "BASF / Conecta.ag: integrei o time desde o início do programa de fidelidade, trabalhando com Product Owners e Product Managers no entendimento dos fluxos de dados, personas e faixas de premiação conforme os gastos do público.",
        "Aliansce Sonae: participei da etapa alfa do aplicativo de fidelidade e da análise da base no Google BigQuery para selecionar os primeiros 1.000 usuários do piloto, incluindo o Shopping Taboão.",
        "Escrevi pessoalmente consultas SQL avançadas no BigQuery, cruzando perfis e dados de consumo para segmentar públicos e preparar as informações usadas no BI.",
        "Usei os achados de consumo para identificar lacunas de produto e discutir benefícios, faixas de recompensa, cashback e prioridades de entrega com PO e PM.",
      ],
      decisions: [
        "Partir do perfil e da jornada de consumo para discutir benefícios com as equipes de produto.",
        "Relacionar os dados de gastos aos critérios de segmentação e às faixas de recompensa.",
        "Trabalhar com PO e PM para conectar o fluxo de dados às regras do programa e ao público do piloto.",
      ],
      learning: [
        "Consultas SQL e análise de perfis de consumo em Google BigQuery.",
        "Segmentação de públicos e construção de personas apoiadas por BI.",
        "Desenho de jornadas de consumo, acúmulo e uso de benefícios.",
        "Colaboração entre dados, produto e negócio na construção de programas de fidelidade.",
      ],
      outcome:
        "Participação em três frentes de fidelidade e benefícios, incluindo a preparação da base inicial de 1.000 usuários de um piloto. Essa experiência consolidou minha atuação em padrões de consumo e decisões de produto orientadas por dados.",
      source: {
        label: "Histórico profissional",
        url: "https://www.linkedin.com/in/brunobisogni/",
      },
      visual: "data",
      references: [
        {
          label: "Vertem · equipe de soluções de fidelidade",
          url: "https://vertem.com/",
        },
        {
          label: "La Moda · benefícios e cashback",
          url: "https://lamoda.com.br/",
        },
        {
          label: "BASF / Conecta.ag · programa de fidelidade",
          url: "https://conecta.ag/",
        },
        {
          label: "Aliansce Sonae · hoje integra a história da ALLOS",
          url: "https://allos.com.br/historia/",
        },
      ],
    },
    {
      id: "levoo",
      client: "Levoo",
      field: "Logística & integrações",
      title: "Conectar sistemas para fazer a operação acontecer.",
      intro:
        "Liderança técnica em um sistema de afiliados e na integração de uma operação de entregas com sistemas bancários.",
      role: "CTO · Liderança técnica",
      period: "2019 — 2020",
      status: "Experiência profissional",
      kind: "professional",
      stack: ["Integração de sistemas", "APIs", "Logística", "Gestão técnica"],
      problem:
        "Conectar uma operação de entregas no mesmo dia a parceiros e sistemas externos, coordenando necessidades de negócio e implementação.",
      contribution: [
        "Liderança do projeto de sistema de afiliados.",
        "Gestão da integração com os sistemas de entregas de um banco.",
        "Coordenação do time de manutenção e desenvolvimento.",
      ],
      decisions: [
        "Alinhar responsabilidades entre equipes e sistemas antes de implementar a integração.",
        "Tratar dependências externas como parte do planejamento de entrega.",
      ],
      learning: [
        "Arquitetura de integração orientada à operação.",
        "Comunicação e alinhamento entre equipes de organizações diferentes.",
        "Priorização técnica em um negócio de logística.",
      ],
      outcome:
        "Atuação profissional em integração e liderança de entrega. Os detalhes do parceiro bancário e da implementação permanecem reservados.",
      source: { label: "Contexto público do case", url: links.oceano },
      visual: "integration",
    },
    {
      id: "foodfinder",
      client: "Food Finder",
      field: "Varejo & arquitetura",
      title: "Traduzir a necessidade do varejo em uma integração.",
      intro:
        "Desenho de integração entre uma plataforma e uma rede varejista, com gestão da equipe de implementação.",
      role: "CTO · Arquitetura e entrega",
      period: "2019",
      status: "Experiência profissional",
      kind: "professional",
      stack: [
        "Arquitetura de integração",
        "Sistemas enterprise",
        "Gestão de implementação",
      ],
      problem:
        "Organizar a integração entre a plataforma Food Finder e o ambiente de uma rede varejista.",
      contribution: [
        "Desenho da arquitetura de integração.",
        "Gestão da equipe responsável pela implementação.",
      ],
      decisions: [
        "Considerar o contexto e as restrições do ambiente de destino.",
        "Conectar desenho técnico, responsabilidades e acompanhamento da execução.",
      ],
      learning: [
        "Desenho de contratos e fronteiras de integração.",
        "Coordenação da implementação com dependências externas.",
        "Gestão técnica com contexto de negócio.",
      ],
      outcome:
        "Experiência profissional de arquitetura e gestão da implementação. A identidade do varejista e os detalhes internos não são expostos.",
      source: { label: "Contexto público do case", url: links.oceano },
      visual: "integration",
    },
    {
      id: "periscopio",
      client: "Periscópio",
      field: "Saúde & educação",
      title: "Uma jornada mais organizada entre escola e saúde.",
      intro:
        "Engenharia de uma plataforma que reúne observações, encaminhamentos e histórico de casos, com permissões para cada papel.",
      role: "Tech lead · Desenvolvimento full stack",
      period: "nov. 2025 — nov. 2026",
      status: "MVP em evolução · piloto em preparação",
      kind: "evolving",
      stack: [
        "TypeScript",
        "Next.js",
        "Tailwind CSS",
        "Fastify",
        "Python",
        "FastAPI",
        "Drizzle",
        "PostgreSQL",
      ],
      problem:
        "Transformar fluxos entre escola e profissionais de saúde em software, preservando o contexto do caso e as responsabilidades de cada participante.",
      contribution: [
        "Modelagem de fluxos em que a escola inicia o registro, o médico encaminha e os especialistas complementam as partes atribuídas.",
        "Implementação de formulários por perfil profissional e regras configuráveis de permissão.",
        "Evolução do protótipo para o MVP e reconstrução do núcleo da aplicação para o piloto.",
        "Integração entre a API TypeScript/Fastify e o serviço de BI/RAG em Python/FastAPI.",
        "Integração de autenticação com Better Auth e PostgreSQL/Neon, com acesso vinculado ao contexto de cliente e às permissões do domínio.",
        "Integração com a API da Groq e contabilização do consumo de tokens de entrada e saída por provedor e modelo.",
        "Correção de normalização de papéis na máquina de estados.",
        "Tratamento de transições concorrentes com transações e atualização condicional.",
        "Testes de regressão e migrações relacionadas às alterações.",
      ],
      decisions: [
        "Usar uma máquina de estados para explicitar transições e responsabilidades.",
        "Tratar conflitos na persistência e comunicar o resultado à aplicação.",
        "Validar regras de produto com especialistas do domínio.",
        "Separar o isolamento entre clientes das permissões de acesso a cada parte do caso.",
        "Instrumentar o consumo de IA para apoiar a avaliação de uso e futuras decisões de otimização.",
      ],
      learning: [
        "Modelagem de domínio e evolução de fluxos.",
        "Concorrência em PostgreSQL e fronteiras de transação.",
        "Testes de autorização e regressão.",
        "Colaboração entre engenharia e especialistas de saúde e educação.",
      ],
      outcome:
        "MVP em evolução e preparação para piloto, com BI e assistente RAG em validação. A autenticação Neon/Better Auth está integrada; federação corporativa SAML/OIDC é uma capacidade distinta, ainda sem implementação confirmada. Grafana e a frente de dados seguem em desenvolvimento. O repositório confirma uma API principal em Fastify e um serviço separado de BI/RAG em FastAPI. Resultados do programa original e validação do software são apresentados separadamente.",
      source: {
        label: "Relato público do MVP",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7519483771901865985/",
      },
      visual: "workflow",
    },
    {
      id: "iris",
      client: "ÍRIS",
      field: "Segurança pessoal & produto",
      title: "Construir tecnologia em torno de uma rede de confiança.",
      intro:
        "Da ideia de organizar evidências de violência contra mulheres a uma aplicação de date safety, com plano de encontro, check-ins e contatos de confiança.",
      role: "Fundador · Tech lead",
      period: "abr. — out. 2026",
      status: "Desenvolvimento de produto",
      kind: "evolving",
      stack: [
        "TypeScript",
        "NestJS",
        "Next.js",
        "Drizzle",
        "PostgreSQL",
        "AWS",
      ],
      problem:
        "Organizar ações de segurança pessoal e a comunicação com uma rede de confiança em uma experiência compreensível.",
      contribution: [
        "Concepção do produto e desenvolvimento da aplicação em conjunto com Renan, após uma POC de IA e infraestrutura entregue pela DreamSquad.",
        "Aplicação Next.js e backend NestJS organizado como monólito modular, com persistência em PostgreSQL via Drizzle.",
        "Plano de encontro com check-ins agendados, avisos aos contatos e acompanhamento das tentativas de entrega.",
      ],
      decisions: [
        "Separar contratos de domínio das implementações de infraestrutura.",
        "Manter módulos no mesmo backend enquanto esse modelo atende ao estágio do produto.",
        "Tratar concorrência nas mudanças de estado e falhas de envio com tarefas persistidas e novas tentativas.",
      ],
      learning: [
        "Injeção de dependências e composição de módulos NestJS.",
        "Modelagem de fluxos e persistência relacional.",
        "Tratamento de falhas em integrações.",
        "Construção de produto em um contexto sensível.",
      ],
      outcome:
        "Aplicação com planos de encontro, check-ins, rede de confiança e registro de eventos. A camada de aplicação coordena tarefas persistidas e novas tentativas para os avisos. Pesquisa com potenciais usuárias orientou o foco; a POC de IA e a infraestrutura inicial são atribuídas à DreamSquad, e a aplicação foi construída com Renan.",
      source: {
        label: "Relato público do produto",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7519461241631797248/",
      },
      visual: "network",
    },
    {
      id: "hivium",
      client: "HIVIUM / Sócio do Tabuleiro",
      field: "Comunidades & empreendedorismo",
      title: "Da operação de jogos a um ecossistema digital.",
      intro:
        "Evolução de uma operação de aluguel de jogos para a construção de uma plataforma voltada a comunidades de RPG e jogos de tabuleiro.",
      role: "Fundador · Produto e liderança técnica",
      period: "2023 — 2026",
      status: "Beta anunciado",
      kind: "evolving",
      stack: ["React", "TypeScript", "Fastify", "APIs", "GCP"],
      problem:
        "Traduzir aprendizados de uma operação real e de comunidades de jogos em uma nova direção de produto.",
      contribution: [
        "Liderança de desenvolvimento e integrações de logística e contratos na operação anterior.",
        "Desenho da arquitetura e organização dos módulos do produto sucessor.",
        "Atuação na construção do beta e na evolução do modelo de negócio.",
      ],
      decisions: [
        "Separar os aprendizados do negócio anterior das hipóteses do novo produto.",
        "Avaliar o que construir e o que integrar.",
        "Organizar uma base de aplicação com autenticação, usuários e comunidades.",
      ],
      learning: [
        "Product discovery e priorização.",
        "Integração de serviços externos.",
        "Arquitetura de monorepo e contratos compartilhados.",
        "Conexão entre engenharia, comunidade e modelo de negócio.",
      ],
      outcome:
        "Beta anunciado publicamente. A HIVIUM consta na seleção Primeiras Vendas 2026 do Sebrae for Startups. A seleção é um vínculo com o programa, não uma certificação técnica.",
      source: {
        label: "Registro do lançamento beta",
        url: "https://www.linkedin.com/feed/update/urn:li:activity:7440522540940177408/",
      },
      visual: "network",
    },
  ],
  en: [],
};
const enCases: Omit<
  CaseStudy,
  "id" | "period" | "kind" | "stack" | "visual"
>[] = [
  {
    client: "w/time · projects with Vertem",
    field: "Customer Insights · Loyalty & cashback",
    title: "Turn consumption patterns into loyalty journeys.",
    intro:
      "At w/time, I joined teams working with Vertem on projects for La Moda, BASF/Conecta.ag, and Aliansce Sonae, connecting consumer analysis, personas, and benefit rules with product decisions.",
    role: "Senior Customer Insights Analyst",
    status: "Professional experience",
    problem:
      "Understand customers, purchasing behavior, and relevant benefits, translating data into loyalty journeys and reward criteria.",
    contribution: [
      "La Moda: worked with the Vertem team on benefit and cashback plans, profile analysis, BI-informed personas, and purchase-to-reward journeys.",
      "BASF / Conecta.ag: contributed from the start of the loyalty initiative, collaborating with Product Owners and Product Managers on data flows, personas, and spending-based reward tiers.",
      "Aliansce Sonae: contributed to the loyalty application’s alpha stage and analyzed consumer data in Google BigQuery to select the first 1,000 pilot users, including Shopping Taboão.",
      "Personally wrote advanced SQL queries in BigQuery, joining customer profile and consumption data to segment audiences and prepare BI inputs.",
      "Used consumption findings to identify product gaps and discuss benefits, reward tiers, cashback and delivery priorities with POs and PMs.",
    ],
    decisions: [
      "Start with consumer profiles and journeys when discussing benefits with product teams.",
      "Connect spending data with segmentation criteria and reward tiers.",
      "Collaborate with POs and PMs to align data flows, program rules, and pilot audiences.",
    ],
    learning: [
      "SQL queries and consumer-profile analysis in Google BigQuery.",
      "BI-informed audience segmentation and persona development.",
      "Designing purchase, reward-accrual, and benefit-redemption journeys.",
      "Cross-functional work across data, product, and business teams on loyalty programs.",
    ],
    outcome:
      "Contributed to three loyalty and benefits initiatives, including preparation of an initial 1,000-user pilot cohort. This experience strengthened my understanding of consumption patterns and data-informed product decisions.",
    source: {
      label: "Professional background",
      url: "https://www.linkedin.com/in/brunobisogni/",
    },
    references: [
      {
        label: "Vertem · loyalty solutions team",
        url: "https://vertem.com/",
      },
      {
        label: "La Moda · benefits and cashback",
        url: "https://lamoda.com.br/",
      },
      {
        label: "BASF / Conecta.ag · loyalty program",
        url: "https://conecta.ag/",
      },
      {
        label: "Aliansce Sonae · now part of ALLOS history",
        url: "https://allos.com.br/historia/",
      },
    ],
  },
  {
    client: "Levoo",
    field: "Logistics & integrations",
    title: "Connect systems to make operations work.",
    intro:
      "Technical leadership for an affiliate system and integration between a delivery operation and banking systems.",
    role: "CTO · Technical leadership",
    status: "Professional experience",
    problem:
      "Connect same-day delivery operations with partners and external systems while coordinating business needs and implementation.",
    contribution: [
      "Led the affiliate-system project.",
      "Managed integration with a bank’s delivery-related systems.",
      "Coordinated maintenance and development work.",
    ],
    decisions: [
      "Align responsibilities between teams and systems before implementation.",
      "Include external dependencies in delivery planning.",
    ],
    learning: [
      "Integration architecture grounded in operations.",
      "Collaboration across organizational boundaries.",
      "Technical prioritization in logistics.",
    ],
    outcome:
      "Professional integration and delivery leadership. Partner identity and internal implementation remain confidential.",
    source: { label: "Public case background", url: links.oceano },
  },
  {
    client: "Food Finder",
    field: "Retail & architecture",
    title: "Turn a retail requirement into an integration.",
    intro:
      "Integration design between a platform and a retail group, with implementation-team management.",
    role: "CTO · Architecture and delivery",
    status: "Professional experience",
    problem:
      "Design an integration between Food Finder and a retail group’s environment.",
    contribution: [
      "Designed the integration architecture.",
      "Managed the implementation team.",
    ],
    decisions: [
      "Account for the constraints of the target environment.",
      "Connect technical design, ownership, and delivery follow-through.",
    ],
    learning: [
      "Integration contracts and boundaries.",
      "Coordination across external dependencies.",
      "Engineering leadership with business context.",
    ],
    outcome:
      "Professional architecture and implementation-management experience. Retailer identity and internal details are not disclosed.",
    source: { label: "Public case background", url: links.oceano },
  },
  {
    client: "Periscópio",
    field: "Healthcare & education",
    title: "A clearer journey between schools and healthcare.",
    intro:
      "A platform organizing observations, referrals, and case history with permissions for each role.",
    role: "Tech lead · Full-stack developer",
    status: "Evolving MVP · pilot preparation",
    problem:
      "Translate school-to-healthcare workflows into software while preserving case context and participant responsibilities.",
    contribution: [
      "Modeled workflows in which the school starts a record, the physician makes referrals, and specialists complete their assigned sections.",
      "Implemented professional-role forms and configurable permissions.",
      "Evolved the prototype into an MVP and rebuilt the application core for the pilot.",
      "Integrated the TypeScript/Fastify API with a separate Python/FastAPI BI/RAG service.",
      "Integrated Better Auth with PostgreSQL/Neon, connecting access to tenant context and domain permissions.",
      "Integrated the Groq API and recorded input/output token usage by provider and model.",
      "Corrected role normalization in the state machine.",
      "Handled concurrent transitions through transactions and conditional updates.",
      "Added related regression tests and migrations.",
    ],
    decisions: [
      "Make transitions and responsibilities explicit through a state machine.",
      "Handle persistence conflicts and communicate them to the application.",
      "Validate product rules with domain specialists.",
      "Distinguish tenant isolation from permissions over individual parts of a case.",
      "Instrument AI usage to inform usage analysis and future optimization decisions.",
    ],
    learning: [
      "Domain modeling and workflow evolution.",
      "PostgreSQL concurrency and transaction boundaries.",
      "Authorization and regression testing.",
      "Collaboration with healthcare and education specialists.",
    ],
    outcome:
      "An evolving MVP in pilot preparation, with BI and a RAG assistant under validation. Neon/Better Auth authentication is integrated; corporate SAML/OIDC federation is a separate capability without a confirmed implementation. Grafana and the data workstream remain in development. The repository confirms a main Fastify API and a separate FastAPI BI/RAG service. Outcomes of the original program are distinguished from software validation.",
    source: {
      label: "Public MVP write-up",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7519483771901865985/",
    },
  },
  {
    client: "ÍRIS",
    field: "Personal safety & product",
    title: "Build technology around a trusted network.",
    intro:
      "From organizing evidence of violence against women to a date-safety application with meeting plans, check-ins, and trusted contacts.",
    role: "Founder · Tech lead",
    status: "Product in development",
    problem:
      "Organize personal-safety actions and communication with trusted contacts in an understandable experience.",
    contribution: [
      "Conceived the product and developed the application with Renan, following an AI and infrastructure POC delivered by DreamSquad.",
      "Next.js application and a modular NestJS monolith, using PostgreSQL persistence through Drizzle.",
      "Meeting plans with scheduled check-ins, contact notifications, and delivery-attempt tracking.",
    ],
    decisions: [
      "Separate domain contracts from infrastructure implementations.",
      "Keep modules in one backend while that topology fits the product stage.",
      "Handle concurrent state changes and delivery failures with persisted tasks and retries.",
    ],
    learning: [
      "Dependency injection and NestJS module composition.",
      "Workflow modeling and relational persistence.",
      "Integration failure handling.",
      "Product development in a sensitive context.",
    ],
    outcome:
      "An evolving product with meeting-plan and notification workflows implemented in the repository. Research with potential users informed the pivot; the case credits DreamSquad for the POC and the two-person team for application development.",
    source: {
      label: "Public product write-up",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7519461241631797248/",
    },
  },
  {
    client: "HIVIUM / Sócio do Tabuleiro",
    field: "Communities & entrepreneurship",
    title: "From game operations to a digital ecosystem.",
    intro:
      "From a game-rental operation to a platform direction serving tabletop gaming and RPG communities.",
    role: "Founder · Product and technical leadership",
    status: "Beta announced",
    problem:
      "Translate operational experience and community needs into a new product direction.",
    contribution: [
      "Led development and logistics/contract integrations for the previous operation.",
      "Designed architecture and module organization for the successor product.",
      "Worked on the beta and business-model evolution.",
    ],
    decisions: [
      "Distinguish lessons from the previous business from new-product hypotheses.",
      "Decide what to build and what to integrate.",
      "Organize an application foundation for authentication, users, and communities.",
    ],
    learning: [
      "Product discovery and prioritization.",
      "External-service integrations.",
      "Monorepo architecture and shared contracts.",
      "Connecting engineering, community needs, and business models.",
    ],
    outcome:
      "A publicly announced beta. HIVIUM appears in the Sebrae for Startups Primeiras Vendas 2026 selection. This is participation in a program, not technical certification.",
    source: {
      label: "Original beta announcement",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7440522540940177408/",
    },
  },
];
cases.en = cases.pt.map((item, index) => ({
  ...item,
  ...enCases[index],
  period:
    item.id === "periscopio"
      ? "Nov 2025 — Nov 2026"
      : item.id === "iris"
        ? "Apr — Oct 2026"
        : item.period,
}));
// Backend contribution confirmed by Bruno on 3 December 2026.
cases.pt.push({
  id: "like-a-bus",
  client: "Like a Bus",
  field: "Mobilidade · Visão computacional",
  title: "De fotos à estimativa de lotação de ônibus.",
  intro:
    "Protótipo vencedor do Hack in Sampa 3. Implementei o backend apresentado em C# e a integração com contagem de pessoas em Python, conectados ao recebimento de fotos pelo frontend.",
  role: "Desenvolvedor backend · Integrante da equipe vencedora",
  period: "2019",
  status: "1º lugar em equipe · protótipo de hackathon",
  kind: "professional",
  stack: [
    "C#",
    "Python",
    "Backend",
    "Processamento de imagens",
    "Integração de sistemas",
  ],
  problem:
    "Dar visibilidade sobre a lotação de ônibus a partir de imagens, dentro do prazo de um hackathon de mobilidade.",
  contribution: [
    "Implementei todo o backend em C# apresentado pela equipe no evento.",
    "Integrei a contagem de pessoas em Python e um coletor que recebia fotos enviadas pelo frontend.",
    "Conectei componentes de linguagens diferentes para demonstrar o fluxo do protótipo.",
  ],
  decisions: [
    "Usar processamento de imagens em Python integrado ao backend C# para compor a solução apresentada.",
    "Organizar o recebimento das fotos e sua passagem pelo fluxo de contagem de pessoas.",
  ],
  learning: [
    "Integração entre backend C# e processamento de imagens em Python.",
    "Construção de uma demonstração técnica sob prazo curto.",
    "Transformação de um problema de mobilidade em um fluxo de software demonstrável.",
  ],
  outcome:
    "A equipe conquistou o 1º lugar no Hack in Sampa 3, registrado pela Câmara Municipal de São Paulo. A contribuição técnica individual é descrita a partir do meu relato. Trata-se do protótipo histórico; não é uma afirmação de operação atual ou de precisão medida da contagem.",
  source: {
    label: "Matéria e vídeo da TV Câmara SP",
    url: "https://www.saopaulo.sp.leg.br/blog/vencedores-do-hack-in-sampa-recebem-premiacao-na-camara/",
  },
  visual: "integration",
  references: [
    {
      label: "Repositório histórico do protótipo",
      url: "https://github.com/brunobisognidev/like-a-bus",
    },
  ],
});
cases.en.push({
  id: "like-a-bus",
  client: "Like a Bus",
  field: "Mobility · Computer vision",
  title: "From photos to bus occupancy estimates.",
  intro:
    "A winning Hack in Sampa 3 prototype. I implemented the C# backend presented at the event and integrated Python people counting with a collector receiving photos from the frontend.",
  role: "Backend developer · Winning team member",
  period: "2019",
  status: "1st place, team award · hackathon prototype",
  kind: "professional",
  stack: [
    "C#",
    "Python",
    "Backend",
    "Processamento de imagens",
    "Integração de sistemas",
  ],
  problem:
    "Make bus occupancy more visible through images within a mobility hackathon deadline.",
  contribution: [
    "Implemented the complete C# backend presented by the team at the event.",
    "Integrated Python people counting and a collector receiving photos submitted from the frontend.",
    "Connected components in different languages to demonstrate the prototype workflow.",
  ],
  decisions: [
    "Integrate Python image processing with a C# backend for the demonstrated solution.",
    "Organize photo collection and its connection to the people-counting workflow.",
  ],
  learning: [
    "Integrating a C# backend with Python image processing.",
    "Building a technical demonstration under a short deadline.",
    "Turning a mobility problem into a demonstrable software workflow.",
  ],
  outcome:
    "The team won 1st place at Hack in Sampa 3, documented by the São Paulo City Council. The individual technical contribution follows my account of the work. This is a historic prototype, without a claim of current operation or measured counting accuracy.",
  source: {
    label: "TV Câmara SP report and video",
    url: "https://www.saopaulo.sp.leg.br/blog/vencedores-do-hack-in-sampa-recebem-premiacao-na-camara/",
  },
  visual: "integration",
  references: [
    {
      label: "Historic prototype repository",
      url: "https://github.com/brunobisognidev/like-a-bus",
    },
  ],
});
cases.pt.push({
  id: "radar",
  client: "Radar Jurídico",
  field: "Dados jurídicos · Produto & integrações",
  title: "Transformar fontes diferentes em uma leitura com contexto.",
  intro:
    "Produto de consulta e acompanhamento de carteira jurídica. Minha contribuição é colaborativa em produto e integração das entregas, conectando necessidades de uso a dados, origem das informações e navegação.",
  role: "Contribuição colaborativa · Produto e integração",
  period: "2026",
  status: "Aplicação em evolução · case colaborativo",
  kind: "evolving",
  stack: [
    "Python",
    "FastAPI",
    "SQLAlchemy",
    "Alembic",
    "PostgreSQL",
    "React",
    "TypeScript",
    "Vite",
  ],
  problem:
    "Organizar informações de fontes diferentes para que uma carteira possa ser consultada, filtrada e compreendida sem esconder a origem ou as lacunas dos dados.",
  contribution: [
    "Colaboração no entendimento do produto e na integração das entregas do time.",
    "Conexão entre consultas, organização de carteira, dossiês e leitura das informações.",
    "O código revisado reúne API FastAPI, persistência SQLAlchemy/PostgreSQL e frontend React/Vite. A implementação técnica é apresentada como trabalho de equipe.",
  ],
  decisions: [
    "Normalizar respostas de provedores para sustentar uma interface de leitura consistente.",
    "Manter origem e contexto dos dados visíveis na leitura do produto.",
    "Distinguir informação ausente de um valor zero para evitar interpretações incorretas.",
  ],
  learning: [
    "Contratos de integração e organização de dados heterogêneos.",
    "Modelagem relacional e evolução de esquema com migrações.",
    "Colaboração entre produto e engenharia para tornar dados compreensíveis.",
  ],
  outcome:
    "A revisão do repositório identificou carteira, dossiê, filtros e rastreabilidade de consultas. A demonstração do portfólio é independente, com empresas e registros inventados; não consulta provedores reais nem faz avaliação jurídica.",
  source: {
    label: "Trajetória e contexto profissional",
    url: "https://www.linkedin.com/in/brunobisogni/",
  },
  visual: "data",
});
cases.en.push({
  id: "radar",
  client: "Radar Jurídico",
  field: "Legal data · Product & integrations",
  title: "Turn different sources into a contextual view.",
  intro:
    "A legal-portfolio lookup and monitoring product. My contribution is collaborative product work and integration of team deliveries, connecting user needs with data, provenance and navigation.",
  role: "Collaborative contribution · Product and integration",
  period: "2026",
  status: "Evolving application · collaborative case",
  kind: "evolving",
  stack: [
    "Python",
    "FastAPI",
    "SQLAlchemy",
    "Alembic",
    "PostgreSQL",
    "React",
    "TypeScript",
    "Vite",
  ],
  problem:
    "Organize different information sources so a portfolio can be searched, filtered and understood while keeping provenance and data gaps visible.",
  contribution: [
    "Collaborated on product understanding and integration of team deliveries.",
    "Connected lookup flows, portfolio organization, dossiers and information interpretation.",
    "The reviewed code combines a FastAPI API, SQLAlchemy/PostgreSQL persistence and a React/Vite frontend. Technical implementation is presented as team work.",
  ],
  decisions: [
    "Normalize provider responses to support a consistent reading interface.",
    "Keep data provenance and context visible.",
    "Distinguish missing information from a zero value to avoid misleading interpretations.",
  ],
  learning: [
    "Integration contracts and heterogeneous-data organization.",
    "Relational modeling and schema evolution through migrations.",
    "Product/engineering collaboration to make data understandable.",
  ],
  outcome:
    "Repository review identified portfolio, dossier, filtering and lookup traceability features. The portfolio demonstration is independent, with invented companies and records; it does not query real providers or provide legal assessments.",
  source: {
    label: "Professional background and context",
    url: "https://www.linkedin.com/in/brunobisogni/",
  },
  visual: "data",
});
export const copy = {
  pt: {
    nav: {
      projects: "Cases",
      press: "Prêmios e imprensa",
      resume: "Currículo",
      links: "Links e contato",
      journey: "Minha história",
      education: "Formação",
      demos: "Demonstrações",
      freelance: "Vamos trabalhar juntos",
      data: "Dados",
    },
    skip: "Ir para o conteúdo",
    eyebrow: "Tech Lead · Desenvolvedor Full Stack Sênior",
    headline: ["Lidero times.", "Construo software.", "Conecto contextos."],
    intro:
      "Sou Bruno Bisogni. Minha trajetória conecta suporte, negócios, dados e engenharia. Construo produtos e conduzo entregas com uma pergunta em mente: como a tecnologia pode fazer sentido para quem precisa dela?",
    cta: "Conheça meu trabalho",
    secondary: "Meu currículo",
    location: "Campinas, Brasil · Português e inglês",
    available: "Disponível para vagas híbridas e presenciais",
    selected: "Projetos com identidade. Decisões com contexto.",
    selectedIntro:
      "Entre no produto por uma demonstração e depois entenda o desafio, minha contribuição e as escolhas técnicas que sustentaram a entrega.",
    viewCase: "Explorar o case",
    all: "Todos os cases",
    delivery: "Experiência em entregas profissionais",
    evolving: "Produtos em evolução",
    evolvingIntro:
      "Projetos com implementação real, apresentados com seu estágio atual.",
    ecosystem: "Experiências que ampliam meu repertório.",
    ecosystemIntro:
      "Trabalho, formação e empreendedorismo. O vínculo com cada organização está descrito abaixo.",
    approach: "Do problema ao produto. Com pessoas no centro.",
    approachText:
      "Minha trajetória passou por operações de logística, varejo, dados e comunidades. Hoje, esses aprendizados orientam a construção de produtos de saúde, segurança pessoal e impacto social.",
    principles: [
      [
        "Entender antes de construir",
        "Contexto, necessidades reais e diálogo com quem conhece o problema.",
      ],
      [
        "Escolher com critério",
        "Arquitetura e ferramentas a serviço da entrega, com complexidade proporcional ao estágio do produto.",
      ],
      [
        "Entregar e aprender",
        "Implementação, revisão e evolução contínua a partir do uso e das necessidades do time.",
      ],
    ],
    contact: "Vamos construir algo que importe?",
    contactText:
      "Para integrar um time, liderar uma entrega ou tirar uma solução do papel.",
    contactCta: "Conversar por e-mail",
    back: "Voltar aos cases",
    problem: "O desafio",
    contribution: "Minha contribuição",
    decisions: "Decisões de engenharia",
    learning: "O que essa experiência consolidou",
    outcome: "Entrega e estágio atual",
    context: "Contexto e referências",
    next: "Próximo case",
    caseIntro:
      "Mais do que uma lista de tecnologias: problemas, escolhas e experiência aplicada.",
    cv: "Tech Lead · Desenvolvedor Full Stack Sênior",
    education: "Formação selecionada",
    skills: "Competências técnicas",
    experience: "Experiência profissional",
    languages: "Idiomas",
    print: "Imprimir currículo",
    pdf: "Baixar PDF",
    press: "Uma trajetória de construção.",
    pressIntro:
      "Produtos, projetos premiados em equipe e registros públicos. Cada marco leva à sua fonte original.",
    freelance: "Seu próximo desafio pode começar aqui.",
    freelanceIntro:
      "Atuo com desenvolvimento backend e full stack, integrações, dados e liderança técnica. Começamos entendendo o problema e definindo uma entrega que faça sentido.",
    services: [
      [
        "Construir produto",
        "Aplicações web, MVPs e evolução de sistemas com TypeScript, Node.js e React/Next.js.",
      ],
      [
        "Conectar sistemas",
        "APIs e integrações orientadas à operação, com atenção a contratos e tratamento de falhas.",
      ],
      [
        "Dar clareza aos dados",
        "Indicadores, consultas SQL e dashboards que conectam a operação às decisões.",
      ],
    ],
    source: "Código deste portfólio",
    footer: "Código, produto e pessoas.",
    private:
      "Cases profissionais apresentados sem expor código privado ou dados de clientes.",
    dataTitle: "Dados que ajudam a enxergar a operação.",
    dataIntro:
      "Minha experiência com dados conecta análise de consumo, personas e jornadas de fidelidade. Na w/time, atuei em projetos para La Moda, BASF/Conecta.ag e Aliansce Sonae, com Google BigQuery e BI.",
  },
  en: {
    nav: {
      projects: "Case studies",
      press: "Awards & press",
      resume: "Résumé",
      links: "Links & contact",
      journey: "My story",
      education: "Education",
      demos: "Demonstrations",
      freelance: "Work with me",
      data: "Data",
    },
    skip: "Skip to content",
    eyebrow: "Tech Lead · Senior Full Stack Developer",
    headline: ["I lead teams.", "Build software.", "Connect contexts."],
    intro:
      "I’m Bruno Bisogni. My career connects support, business, data and engineering. I build products and lead delivery around one question: how can technology make sense for the people who need it?",
    cta: "Explore my work",
    secondary: "My résumé",
    location: "Campinas, Brazil · Portuguese and English",
    available: "Open to hybrid and on-site opportunities",
    selected: "Products with identity. Decisions with context.",
    selectedIntro:
      "Explore a product demonstration, then understand the challenge, my contribution and the engineering choices behind delivery.",
    viewCase: "Explore case study",
    all: "All case studies",
    delivery: "Professional delivery experience",
    evolving: "Evolving products",
    evolvingIntro:
      "Projects with real implementation, presented at their current stage.",
    ecosystem: "Experience that expands my perspective.",
    ecosystemIntro:
      "Work, education, and entrepreneurship. Each organization’s connection is explained below.",
    approach: "From problem to product. With people at the center.",
    approachText:
      "My background spans logistics, retail, data, and communities. Today, those lessons inform products in healthcare, personal safety, and social impact.",
    principles: [
      [
        "Understand before building",
        "Context, real needs, and conversations with people who know the problem.",
      ],
      [
        "Choose deliberately",
        "Architecture and tools that serve delivery, with complexity suited to the product stage.",
      ],
      [
        "Deliver and learn",
        "Implementation, review, and iteration informed by use and the team’s needs.",
      ],
    ],
    contact: "Let’s build something that matters.",
    contactText: "Join a team, lead a delivery, or bring a solution to life.",
    contactCta: "Start a conversation",
    back: "Back to case studies",
    problem: "The challenge",
    contribution: "My contribution",
    decisions: "Engineering decisions",
    learning: "What this experience strengthened",
    outcome: "Delivery and current stage",
    context: "Context and references",
    next: "Next case study",
    caseIntro:
      "More than a list of technologies: problems, choices, and applied experience.",
    cv: "Tech Lead · Senior Full Stack Developer",
    education: "Selected education",
    skills: "Technical skills",
    experience: "Professional experience",
    languages: "Languages",
    print: "Print résumé",
    pdf: "Download PDF",
    press: "A journey of building.",
    pressIntro:
      "Products, team awards, and public records. Each milestone links to its original source.",
    freelance: "Your next challenge can start here.",
    freelanceIntro:
      "I work on backend and full-stack development, integrations, data, and technical delivery. We start by understanding the problem and defining a useful deliverable.",
    services: [
      [
        "Build a product",
        "Web applications, MVPs, and system evolution with TypeScript, Node.js, and React/Next.js.",
      ],
      [
        "Connect systems",
        "Operational APIs and integrations, with attention to contracts and failure handling.",
      ],
      [
        "Make data useful",
        "Metrics, SQL queries, and dashboards that connect operations with decisions.",
      ],
    ],
    source: "Portfolio source code",
    footer: "Code, product, and people.",
    private: "Professional cases preserve private code and client data.",
    dataTitle: "Data that makes operations clearer.",
    dataIntro:
      "My data work connects consumer analysis, personas, and loyalty journeys. At w/time, I contributed to projects for La Moda, BASF/Conecta.ag, and Aliansce Sonae using Google BigQuery and BI.",
  },
};
export const institutions = [
  {
    name: "Rocketseat",
    image: "brands/rocketseat.svg",
    url: "https://www.rocketseat.com.br/",
    type: { pt: "Formação", en: "Education" },
    description: {
      pt: "Formação Node.js: aprofundamento em backend, APIs e organização de aplicações.",
      en: "Node.js training: backend development, APIs, and application structure.",
    },
  },
  {
    name: "Founder Institute",
    image: "brands/founder-institute.png",
    url: "https://fi.co/",
    type: { pt: "Empreendedorismo", en: "Entrepreneurship" },
    description: {
      pt: "Programa de empreendedorismo e Advisor Lab, conectando produto, validação e negócio.",
      en: "Entrepreneurship program and Advisor Lab, connecting product, validation, and business.",
    },
  },
  {
    name: "wtime",
    image: "brands/wtime.png",
    url: "https://wtime.com.br/",
    type: { pt: "Experiência profissional", en: "Professional experience" },
    description: {
      pt: "Analista sênior de Customer Insights: dashboards e indicadores com BigQuery e Power BI.",
      en: "Senior Customer Insights Analyst: dashboards and indicators with BigQuery and Power BI.",
    },
  },
];
