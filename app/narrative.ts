import type { Locale } from "./portfolio";
export const projectIdentity: Record<
  string,
  {
    image?: string;
    background: string;
    name: string;
    subtitle: Record<Locale, string>;
  }
> = {
  periscopio: {
    image: "projects/periscopio.webp",
    background: "#edf4f1",
    name: "Periscópio",
    subtitle: {
      pt: "Escola, cuidado e informação conectados.",
      en: "Connecting schools, care and information.",
    },
  },
  iris: {
    image: "projects/iris.png",
    background: "#fff8fb",
    name: "ÍRIS",
    subtitle: {
      pt: "O combinado de uma rede de confiança.",
      en: "A shared plan with trusted contacts.",
    },
  },
  radar: {
    image: "projects/radar.svg",
    background: "#101c18",
    name: "Radar Jurídico",
    subtitle: {
      pt: "Contexto para compreender uma carteira.",
      en: "Context for understanding a case portfolio.",
    },
  },
  hivium: {
    image: "projects/hivium.png",
    background: "#173d32",
    name: "HIVIUM",
    subtitle: {
      pt: "Comunidade também é um produto.",
      en: "Community is part of the product.",
    },
  },
  wtime: {
    image: "brands/wtime.png",
    background: "#f2eee4",
    name: "w/time · Vertem",
    subtitle: {
      pt: "Consumo, dados e jornadas de fidelidade.",
      en: "Consumption, data and loyalty journeys.",
    },
  },
  "like-a-bus": {
    background: "#dfb883",
    name: "Like a Bus",
    subtitle: {
      pt: "Visão computacional para mobilidade.",
      en: "Computer vision for mobility.",
    },
  },
  levoo: {
    background: "#e5ede2",
    name: "Levoo",
    subtitle: {
      pt: "Integrações que sustentam uma operação.",
      en: "Integrations supporting operations.",
    },
  },
  foodfinder: {
    background: "#e7dcc9",
    name: "Food Finder",
    subtitle: {
      pt: "Arquitetura entre plataforma e varejo.",
      en: "Architecture between platform and retail.",
    },
  },
};
export const narrative = {
  pt: {
    title: "Uma carreira construída entre sistemas, negócios e pessoas.",
    lead: "Minha história não começou com um cargo de liderança. Começou resolvendo problemas de quem precisava continuar trabalhando. O suporte me ensinou a escutar; os projetos web, a entregar; empreender, a decidir; os dados, a questionar. Hoje reúno essas experiências quando desenho software e conduzo uma equipe.",
    introduction:
      "Sou Bruno de Araújo Bisogni. Atuo entre engenharia de software, produto e liderança técnica. Meu repertório inclui suporte corporativo, consultoria web, comércio digital, integrações, análise de consumo e construção de produtos próprios. É desse encontro entre execução e contexto que vem minha maneira de trabalhar.",
    chapters: [
      {
        period: "2010",
        title: "Antes de construir sistemas, aprendi a sustentar uma operação.",
        text: "No suporte bilíngue de segundo nível da Asyst e no atendimento à rede Vivara, trabalhei com incidentes, backlog, acesso remoto, conectividade e sistemas usados na rotina das empresas. Entender a urgência de quem está do outro lado da tela se tornou uma parte do meu olhar sobre software.",
        bridge:
          "Essa experiência reaparece hoje na atenção a falhas, permissões e continuidade dos fluxos.",
        case: "periscopio",
      },
      {
        period: "2011–2016",
        title:
          "De resolver chamados a organizar entregas e liderar tecnologia.",
        text: "Na bbisogni consult internet, conduzi projetos web para pequenos e médios negócios, do escopo à entrega. Depois, como CTO e CMO na ABCE Service, conectei tecnologia, marketing e relacionamento com o mercado, incluindo o projeto Social Ball. Aprendi que uma decisão técnica precisa fazer sentido para a operação e para o negócio.",
        bridge:
          "Foi a base para trabalhar com especialistas, traduzir necessidades e coordenar diferentes áreas.",
        case: "levoo",
      },
      {
        period: "2017–2019",
        title: "Os hackathons aproximaram código de problemas públicos.",
        text: "Participei de equipes que criaram protótipos para saúde, mobilidade, educação financeira e varejo. Na VirtualLight, minha atuação em finanças, produto e relacionamento com investidores também ampliou a visão de negócio. No Like a Bus, implementei o backend em C# e a integração com contagem de pessoas em Python. A equipe conquistou o primeiro lugar no Hack in Sampa 3.",
        bridge:
          "Saúde e impacto social aparecem nessa trajetória antes dos produtos recentes: Agenda SUS e E-SUS são parte desse caminho.",
        case: "like-a-bus",
      },
      {
        period: "2019–2023",
        title: "Integrações e dados deram profundidade às decisões de produto.",
        text: "Passei por logística na Levoo, arquitetura de integração na Food Finder, e-commerce na Elaroye e coordenação de projetos na DevBoutique. Na w/time, com as equipes da Vertem, escrevi SQL no BigQuery para cruzar perfis e consumo, preparar BI e apoiar jornadas de fidelidade. A seleção de uma base inicial de 1.000 clientes para o piloto, incluindo Shopping Taboão, conectou análise à construção de produto.",
        bridge:
          "Aprendi a perguntar qual decisão um dado precisa apoiar antes de escolher o indicador ou a ferramenta.",
        case: "wtime",
      },
      {
        period: "2023–2026",
        title: "Empreender tornou as escolhas técnicas ainda mais concretas.",
        text: "A Sócio do Tabuleiro nasceu de uma operação real de aluguel de jogos. Liderar produto e tecnologia colocou comunidade, contratos, logística e prioridades na mesma conversa. A HIVIUM surgiu dos aprendizados dessa operação. Founder Institute, Advisor Lab e a experiência de liderança comunitária no Rotaract ampliaram meu repertório de gestão.",
        bridge:
          "O que construir, o que integrar e o que deixar para depois passaram a ser decisões de negócio e engenharia ao mesmo tempo.",
        case: "hivium",
      },
      {
        period: "2025–2026",
        title: "Software para cuidado, segurança e informação com contexto.",
        text: "No Periscópio, trabalhei na digitalização de uma metodologia de acompanhamento entre escola e profissionais de saúde. Na ÍRIS, concebi o produto e desenvolvi a aplicação com Renan, aproximando o plano de encontro de uma prática que já existia entre amigas. No Radar Jurídico, minha atuação colaborativa em produto e integração conecta dados, origem das informações e leitura de uma carteira.",
        bridge:
          "São contextos diferentes ligados pela mesma preocupação: quem usa precisa compreender o sistema e poder confiar nos seus limites.",
        case: "iris",
      },
    ],
    humanTitle: "O estudo das pessoas também faz parte da minha formação.",
    human:
      "Curso Estudos Teóricos Psicanalíticos e Sociais, na modalidade EAD. Esse aprendizado se conecta ao meu interesse por escuta, relações humanas e contexto social — temas presentes tanto na gestão de equipes quanto nos produtos que escolho construir. É uma formação em andamento que amplia meu repertório para compreender necessidades e trabalhar com diferentes especialidades.",
    leadership:
      "Minha forma de liderar é aproximar especialidades: entender o problema com quem vive a rotina, tornar as decisões técnicas compreensíveis e organizar uma entrega que a equipe consiga sustentar. Produto, dados e engenharia são partes da mesma conversa.",
    educationTitle: "Aprendizado que se conecta ao trabalho.",
    educationIntro:
      "Formações em engenharia, produto, negócio e pessoas. A relação com os projetos está descrita em cada trilha; cursos complementares são apresentados com seu escopo, sem equivalência a graduação ou certificação profissional externa.",
    recognitionTitle: "Protótipos, equipes e reconhecimento.",
    recognitionIntro:
      "Os prêmios fazem parte da trajetória de construção. As soluções abaixo foram apresentadas em hackathons; cada registro distingue a proposta do protótipo de uma operação em produção.",
  },
  en: {
    title: "A career built across systems, business and people.",
    lead: "My career did not start with a leadership title. It started by solving problems for people who needed to keep working. Support taught me to listen; web projects, to deliver; entrepreneurship, to make decisions; data, to ask better questions. I bring these experiences together when designing software and leading a team.",
    introduction:
      "I’m Bruno de Araújo Bisogni. I work across software engineering, product and technical leadership. My background spans corporate support, web consulting, digital commerce, integrations, consumer analytics and building products. That connection between implementation and context shapes how I work.",
    chapters: [
      {
        period: "2010",
        title: "Before building systems, I learned to support an operation.",
        text: "In bilingual second-level support at Asyst and support for the Vivara retail network, I worked with incidents, backlogs, remote access, connectivity and business systems. Understanding the urgency on the other side of the screen became part of how I think about software.",
        bridge:
          "That experience informs my attention to failures, permissions and workflow continuity today.",
        case: "periscopio",
      },
      {
        period: "2011–2016",
        title:
          "From resolving tickets to organizing delivery and leading technology.",
        text: "At bbisogni consult internet, I led web projects for small and medium businesses from scope to delivery. Later, as CTO and CMO at ABCE Service, I connected technology, marketing and market relationships, including Social Ball. I learned that engineering decisions need to make sense for operations and the business.",
        bridge:
          "This laid the foundation for working with specialists, translating requirements and coordinating functions.",
        case: "levoo",
      },
      {
        period: "2017–2019",
        title: "Hackathons brought code closer to public challenges.",
        text: "I joined teams building prototypes for healthcare, mobility, financial education and retail. Finance, product and investor-facing work at VirtualLight expanded my business perspective. At Like a Bus, I implemented the C# backend and integrated Python people counting. Our team won first place at Hack in Sampa 3.",
        bridge:
          "Healthcare and social impact predate my recent products: Agenda SUS and E-SUS are part of that journey.",
        case: "like-a-bus",
      },
      {
        period: "2019–2023",
        title: "Integrations and data added depth to product decisions.",
        text: "My work covered logistics at Levoo, integration architecture at Food Finder, e-commerce at Elaroye and project coordination at DevBoutique. At w/time, with Vertem teams, I wrote BigQuery SQL to join customer profiles and consumption, prepare BI inputs and inform loyalty journeys. Selecting an initial 1,000-customer pilot cohort, including Shopping Taboão, connected analysis with product development.",
        bridge:
          "I learned to ask which decision the data should support before choosing a metric or tool.",
        case: "wtime",
      },
      {
        period: "2023–2026",
        title: "Entrepreneurship made technical choices tangible.",
        text: "Sócio do Tabuleiro began as a real game-rental operation. Leading product and technology brought community, contracts, logistics and priorities into the same conversation. HIVIUM grew from those lessons. Founder Institute, Advisor Lab and community leadership at Rotaract broadened my management perspective.",
        bridge:
          "What to build, integrate or defer became a shared business and engineering decision.",
        case: "hivium",
      },
      {
        period: "2025–2026",
        title: "Software for care, safety and information with context.",
        text: "At Periscópio, I worked on digitizing a school-to-healthcare monitoring methodology. At ÍRIS, I conceived the product and co-developed it with Renan, turning an existing practice among friends into a meeting plan. At Radar Jurídico, collaborative product and integration work connects data, provenance and portfolio understanding.",
        bridge:
          "Different domains share the same concern: people should understand the system and be able to trust its limits.",
        case: "iris",
      },
    ],
    humanTitle: "Studying people is part of my development too.",
    human:
      "I am studying Estudos Teóricos Psicanalíticos e Sociais (Theoretical Psychoanalytic and Social Studies) through distance learning. This connects with my interest in listening, human relationships and social context, both in team leadership and product choices. These ongoing studies broaden my perspective on understanding needs and working across specialties.",
    leadership:
      "My approach to leadership is to connect specialties: understand the problem with the people doing the work, make engineering decisions understandable and organize delivery the team can sustain. Product, data and engineering belong in the same conversation.",
    educationTitle: "Learning connected to practice.",
    educationIntro:
      "Education across engineering, product, business and people. Each track explains its connection to projects. Continuing education is presented within its scope, without implying a completed university degree or an external professional certification.",
    recognitionTitle: "Prototypes, teams and recognition.",
    recognitionIntro:
      "Awards are part of a broader building journey. These solutions were presented at hackathons; their descriptions distinguish prototype proposals from production operations.",
  },
} as const;
export const educationTracks = {
  pt: [
    {
      title: "Engenharia e arquitetura",
      institution: "Rocketseat · Full Cycle",
      period: "2022–2026",
      text: "Formação Node.js como eixo de aprofundamento em backend, acompanhada por NestJS e DDD. Na Full Cycle, estudos de arquitetura, Docker, SOLID e REST. A ponte com os projetos aparece na organização modular da ÍRIS, nas APIs e nas decisões de persistência do Periscópio.",
      links: [
        [
          "Formação Node.js · 2026",
          "https://app.rocketseat.com.br/certificates/4149998d-80cc-45e1-8d9d-e71457705786",
        ],
        [
          "REST · Full Cycle · 2026",
          "https://fullcycle.com.br/certificado/443785cc-d69d-4f9b-a698-409d5f566235",
        ],
        [
          "Arquitetura · Full Cycle · 2023",
          "https://fullcycle.com.br/certificado/950cbf09-0a9c-4582-a298-03cce5253aba",
        ],
      ],
    },
    {
      title: "Produto e análise",
      institution: "Escola DNC · ComSchool · FIAP",
      period: "2020–2026",
      text: "Product Manager, discovery, MVP, backlog, UX e análise com SQL na DNC. E-commerce, Analytics, Data Studio e Tag Manager na ComSchool. Salesforce Development na FIAP em 2021. Repertório conectado à análise de consumo na Vertem e à passagem de necessidade para implementação nos produtos.",
      links: [
        [
          "Formações e certificados no LinkedIn",
          "https://www.linkedin.com/in/brunobisogni/details/certifications/",
        ],
      ],
    },
    {
      title: "Empreendedorismo e liderança",
      institution: "Founder Institute · Advisor Lab · FI Leadership Lab",
      period: "2023–2025",
      text: "Programa de empreendedorismo em 2023, Advisor Lab em 2024 e FI Leadership Lab. Imersão advisor pela Investidores.vc em 2025. Aprendizado sobre validação, modelo de negócio e liderança que acompanha a Sócio do Tabuleiro, a HIVIUM e a construção da Oceano Azul.",
      links: [
        [
          "FI Leadership Lab · 2024",
          "https://cdn.disco.co/certificates/6fa7ec06-03f0-42e1-bcca-e1d47e43a4be.png",
        ],
        ["Founder Institute", "https://fi.co/"],
      ],
    },
    {
      title: "Pessoas e contexto social",
      institution: "Estudos Teóricos Psicanalíticos e Sociais",
      period: "Em andamento · EAD",
      text: "Formação em andamento que se conecta ao interesse por relações humanas, escuta e contexto social. Essa perspectiva amplia o repertório de gestão e de construção de produtos de saúde, educação e impacto social.",
      links: [],
    },
  ],
  en: [
    {
      title: "Engineering and architecture",
      institution: "Rocketseat · Full Cycle",
      period: "2022–2026",
      text: "Node.js training as a core backend program, alongside NestJS and DDD. Full Cycle studies include architecture, Docker, SOLID and REST. These connect with ÍRIS modular organization, APIs and Periscópio persistence decisions.",
      links: [
        [
          "Node.js program · 2026",
          "https://app.rocketseat.com.br/certificates/4149998d-80cc-45e1-8d9d-e71457705786",
        ],
        [
          "REST · Full Cycle · 2026",
          "https://fullcycle.com.br/certificado/443785cc-d69d-4f9b-a698-409d5f566235",
        ],
        [
          "Architecture · Full Cycle · 2023",
          "https://fullcycle.com.br/certificado/950cbf09-0a9c-4582-a298-03cce5253aba",
        ],
      ],
    },
    {
      title: "Product and analytics",
      institution: "Escola DNC · ComSchool · FIAP",
      period: "2020–2026",
      text: "Product Manager, discovery, MVP, backlog, UX and SQL analysis at DNC. E-commerce, Analytics, Data Studio and Tag Manager at ComSchool. Salesforce Development at FIAP in 2021. This background connects consumer analytics at Vertem with turning product needs into implementation.",
      links: [
        [
          "Education and certificates on LinkedIn",
          "https://www.linkedin.com/in/brunobisogni/details/certifications/",
        ],
      ],
    },
    {
      title: "Entrepreneurship and leadership",
      institution: "Founder Institute · Advisor Lab · FI Leadership Lab",
      period: "2023–2025",
      text: "Entrepreneurship program in 2023, Advisor Lab in 2024 and FI Leadership Lab. Advisor immersion at Investidores.vc in 2025. Validation, business-model and leadership learning alongside Sócio do Tabuleiro, HIVIUM and Oceano Azul.",
      links: [
        [
          "FI Leadership Lab · 2024",
          "https://cdn.disco.co/certificates/6fa7ec06-03f0-42e1-bcca-e1d47e43a4be.png",
        ],
        ["Founder Institute", "https://fi.co/"],
      ],
    },
    {
      title: "People and social context",
      institution: "Estudos Teóricos Psicanalíticos e Sociais",
      period: "In progress · Distance learning",
      text: "Ongoing studies connected to my interest in human relationships, listening and social context. This adds perspective to management and building healthcare, education and social-impact products.",
      links: [],
    },
  ],
};
export const recognitions = [
  {
    year: "2019",
    name: "Like a Bus",
    award: {
      pt: "1º lugar · Hack in Sampa 3",
      en: "1st place · Hack in Sampa 3",
    },
    description: {
      pt: "Protótipo de lotação de ônibus por imagens. Meu backend em C# integrado à contagem de pessoas em Python.",
      en: "Image-based bus occupancy prototype. My C# backend integrated with Python people counting.",
    },
    url: "https://www.saopaulo.sp.leg.br/blog/vencedores-do-hack-in-sampa-recebem-premiacao-na-camara/",
  },
  {
    year: "2019",
    name: "Future Law",
    award: { pt: "3º lugar · Future Law", en: "3rd place · Future Law" },
    description: {
      pt: "Proposta de digitalização de contratos, conectando tecnologia e fluxos jurídicos.",
      en: "Contract-digitization concept connecting technology with legal workflows.",
    },
    url: "https://www.linkedin.com/in/brunobisogni/details/honors/",
  },
  {
    year: "2019",
    name: "Varejo 2.0",
    award: { pt: "2º lugar · Lar Center", en: "2nd place · Lar Center" },
    description: {
      pt: "Protótipo de orientação em shopping com realidade aumentada e gamificação.",
      en: "A mall-navigation prototype using augmented reality and gamification.",
    },
    url: "https://www.linkedin.com/in/brunobisogni/details/honors/",
  },
  {
    year: "2019",
    name: "Dom Pedrito",
    award: {
      pt: "2º lugar · Shopping Dom Pedro",
      en: "2nd place · Shopping Dom Pedro",
    },
    description: {
      pt: "Proposta de carteira de créditos e benefícios para funcionários do shopping.",
      en: "A credit-wallet and benefits concept for shopping-center employees.",
    },
    url: "https://www.linkedin.com/in/brunobisogni/details/honors/",
  },
  {
    year: "2018",
    name: "Desfrute",
    award: {
      pt: "Vencedor da etapa · AngelHack São Paulo",
      en: "Stage winner · AngelHack São Paulo",
    },
    description: {
      pt: "Chatbot para facilitar o acesso de pessoas idosas à informação, com Node-RED e IBM Watson registrados no histórico.",
      en: "A chatbot to help older adults access information, with Node-RED and IBM Watson recorded in the project history.",
    },
    url: "https://www.linkedin.com/in/brunobisogni/details/honors/",
  },
  {
    year: "2018",
    name: "Hack and Bike",
    award: { pt: "2º lugar · Hack and Bike", en: "2nd place · Hack and Bike" },
    description: {
      pt: "Proposta em PWA para conectar diferentes modais de transporte.",
      en: "A PWA concept connecting different transport modes.",
    },
    url: "https://www.linkedin.com/in/brunobisogni/details/honors/",
  },
  {
    year: "2017",
    name: "Groove City",
    award: { pt: "1º lugar · AGI#TECH", en: "1st place · AGI#TECH" },
    description: {
      pt: "Protótipo de educação financeira por construção de cidades, gamificação e realidade aumentada.",
      en: "A financial-education prototype combining city building, gamification and augmented reality.",
    },
    url: "https://canalexecutivoblog.wordpress.com/2017/08/28/app-de-cartao-mesada-usa-gamification-e-ar-para-educacao-financeira-de-adolescentes/",
  },
  {
    year: "2017",
    name: "Agenda SUS",
    award: {
      pt: "Equipe premiada · 2º Hackathon IMA Campinas",
      en: "Award-winning team · 2nd IMA Campinas Hackathon",
    },
    description: {
      pt: "Protótipo de agendamento e organização de filas do SUS. Primeiro lugar registrado no meu perfil; premiação também citada no anuário Tele.Síntese.",
      en: "A public-health scheduling and queue prototype. First place is recorded on my profile; the team award also appears in Tele.Síntese.",
    },
    url: "https://www.momentoeditorial.com.br/eventos/anuariots/Anuario-TeleSintese-Inovacao-em-Comunicacoes-2017.pdf",
  },
  {
    year: "2017",
    name: "PopCell",
    award: { pt: "2º lugar · Assertiva", en: "2nd place · Assertiva" },
    description: {
      pt: "Protótipo de segmentação de públicos e campanhas orientadas por dados para pequenos varejistas.",
      en: "A data-informed audience-segmentation and campaign prototype for small retailers.",
    },
    url: "https://www.linkedin.com/in/brunobisogni/details/honors/",
  },
  {
    year: "2017",
    name: "E-SUS",
    award: {
      pt: "2º lugar · Hackathon da Saúde de São Paulo",
      en: "2nd place · São Paulo Health Hackathon",
    },
    description: {
      pt: "Protótipo de análise de consumo e visualização de estoques de medicamentos, com integrantes e colocação registrados pela Prefeitura.",
      en: "A medication-consumption and stock-visualization prototype, with team members and ranking documented by the city government.",
    },
    url: "https://prefeitura.sp.gov.br/web/saude/w/noticias/233129",
  },
  {
    year: "",
    name: "Hackathon Zenvia",
    award: { pt: "4º lugar · Zenvia", en: "4th place · Zenvia" },
    description: {
      pt: "Proposta de consulta de processos por chatbot para escritórios de advocacia. Data não informada no registro.",
      en: "A legal-case lookup chatbot concept for law firms. The record does not specify a date.",
    },
    url: "https://www.linkedin.com/in/brunobisogni/details/honors/",
  },
];
