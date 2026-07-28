export type Locale = "pt" | "en";
type L<T = string> = Record<Locale, T>;

export const GITHUB_URL = "https://github.com/jaovic";
export const LINKEDIN_URL = "https://www.linkedin.com/in/jaovic";
export const EMAIL = "joao.martins@cactusgaming.net";

/* ---------------------------------------------------------------- UI STRINGS */
export const ui = {
  nav: {
    about: { pt: "Sobre", en: "About" },
    expertise: { pt: "Especialidades", en: "Expertise" },
    experience: { pt: "Experiência", en: "Experience" },
    work: { pt: "Projetos", en: "Work" },
    contact: { pt: "Contato", en: "Contact" },
  },
  hero: {
    kicker: {
      pt: "Engenheiro de Software · Back-end",
      en: "Software Engineer · Back-end",
    },
    role: {
      pt: "Back-end de sistemas de alta escala",
      en: "High-scale back-end systems",
    },
    tagline: {
      pt: "Pagamentos, plataformas financeiras e arquiteturas multi-tenant que se mantêm seguras e consistentes sob volumetria extrema.",
      en: "Payments, financial platforms and multi-tenant architectures that stay secure and consistent under extreme load.",
    },
    availability: {
      pt: "Aberto a conversas",
      en: "Open to conversations",
    },
    cta_contact: { pt: "Fale comigo", en: "Get in touch" },
    cta_work: { pt: "Ver projetos", en: "See work" },
    photo_alt: { pt: "Foto de João Vitor", en: "Photo of João Vitor" },
  },
  sections: {
    about: { pt: "Sobre", en: "About" },
    expertise: { pt: "O que eu construo", en: "What I build" },
    experience: { pt: "Trajetória", en: "Experience" },
    work: { pt: "Projetos & Estudos de caso", en: "Work & Case studies" },
    repos: { pt: "No GitHub", en: "On GitHub" },
    contact: { pt: "Vamos conversar", en: "Let's talk" },
  },
  labels: {
    now: { pt: "atual", en: "present" },
    caseStudy: { pt: "Estudo de caso", en: "Case study" },
    proprietary: {
      pt: "Código proprietário · descrição anonimizada",
      en: "Proprietary code · anonymized write-up",
    },
    stack: { pt: "Stack", en: "Stack" },
    viewRepo: { pt: "Ver repositório", en: "View repository" },
    allRepos: { pt: "Ver todos os repositórios", en: "See all repositories" },
    highlights: { pt: "Destaques", en: "Highlights" },
  },
  contact: {
    body: {
      pt: "Procuro desafios de back-end onde escala, consistência e segurança realmente importam. Se isso descreve o seu time, vamos falar.",
      en: "I'm after back-end challenges where scale, consistency and security genuinely matter. If that's your team, let's talk.",
    },
    email: { pt: "Enviar e-mail", en: "Send an email" },
  },
  footer: {
    built: {
      pt: "Feito com Next.js, React e Tailwind.",
      en: "Built with Next.js, React and Tailwind.",
    },
  },
} satisfies Record<string, Record<string, L>>;

/* ------------------------------------------------------------------ METRICS */
export const metrics: { value: string; label: L }[] = [
  {
    value: "1B+",
    label: { pt: "requisições / minuto", en: "requests / minute" },
  },
  {
    value: "10+",
    label: { pt: "operadoras multi-tenant", en: "multi-tenant operators" },
  },
  {
    value: "Go · PHP · Node",
    label: { pt: "linguagens em produção", en: "languages in production" },
  },
  {
    value: "2023 →",
    label: { pt: "construindo em produção", en: "shipping to production" },
  },
];

/* -------------------------------------------------------------------- ABOUT */
export const about: L<string[]> = {
  pt: [
    "Sou desenvolvedor back-end especializado em sistemas de alta escala e criticidade — pagamentos, plataformas financeiras e arquiteturas multi-tenant que precisam se manter seguras e consistentes sob volumetria extrema.",
    "Hoje atuo na Cactus Gaming, no back-end de uma plataforma B2B de iGaming que atende dezenas de operadoras e processa mais de 1 bilhão de requisições por minuto. Meu dia a dia gira em torno de fluxos financeiros críticos — carteira digital, depósitos, saques e integrações com PSPs — lidando com concorrência, race conditions, atomicidade, idempotência e consistência transacional.",
    "Tenho base full stack sólida (Node/Nest, Vue/Nuxt, React/Next), o que me dá visão de ponta a ponta — da modelagem de dados à entrega ao usuário final. Também tenho interesse ativo em segurança da informação e conformidade (LGPD), com participação em bug bounty e CTFs.",
  ],
  en: [
    "I'm a back-end developer specialized in high-scale, high-criticality systems — payments, financial platforms and multi-tenant architectures that must stay secure and consistent under extreme load.",
    "Today I work at Cactus Gaming on the back-end of a B2B iGaming platform that serves dozens of operators and processes over 1 billion requests per minute. My day-to-day revolves around critical financial flows — digital wallet, deposits, withdrawals and PSP integrations — handling concurrency, race conditions, atomicity, idempotency and transactional consistency.",
    "I have a solid full-stack foundation (Node/Nest, Vue/Nuxt, React/Next), which gives me end-to-end perspective — from data modeling to final delivery. I'm also actively into information security and compliance (LGPD), taking part in bug bounty programs and CTFs.",
  ],
};

/* ---------------------------------------------------------------- EXPERTISE */
export const expertise: { title: L; desc: L }[] = [
  {
    title: { pt: "Idempotência & exactly-once", en: "Idempotency & exactly-once" },
    desc: {
      pt: "Fluxos financeiros que nunca cobram nem creditam duas vezes, mesmo com retries e falhas parciais.",
      en: "Financial flows that never double-charge or double-credit, even under retries and partial failures.",
    },
  },
  {
    title: { pt: "Concorrência & race conditions", en: "Concurrency & race conditions" },
    desc: {
      pt: "Atomicidade e consistência transacional sob alta volumetria, com locks e desenho de estado corretos.",
      en: "Atomicity and transactional consistency under high load, with proper locking and state design.",
    },
  },
  {
    title: { pt: "Webhooks confiáveis", en: "Reliable webhooks" },
    desc: {
      pt: "Entrega idempotente via outbox, backoff, deduplicação e assinatura HMAC-SHA256.",
      en: "Idempotent delivery via outbox, backoff, deduplication and HMAC-SHA256 signing.",
    },
  },
  {
    title: { pt: "Arquitetura multi-tenant", en: "Multi-tenant architecture" },
    desc: {
      pt: "Isolamento por operadora, configuração por tenant e provedores plugáveis via registry + factory.",
      en: "Per-operator isolation, per-tenant configuration and pluggable providers via registry + factory.",
    },
  },
  {
    title: { pt: "Analytics em escala", en: "Analytics at scale" },
    desc: {
      pt: "Roteamento de queries entre Apache Pinot, Databricks e MySQL, com pré-agregação para dashboards rápidos.",
      en: "Query routing across Apache Pinot, Databricks and MySQL, with pre-aggregation for fast dashboards.",
    },
  },
  {
    title: { pt: "Streaming & mensageria", en: "Streaming & messaging" },
    desc: {
      pt: "Processamento assíncrono e escalável com Kafka e SQS/Lambda para desacoplar e absorver picos.",
      en: "Async, scalable processing with Kafka and SQS/Lambda to decouple and absorb spikes.",
    },
  },
];

/* --------------------------------------------------------------- EXPERIENCE */
export const experience: {
  company: string;
  role: L;
  period: L;
  location: L;
  bullets: L<string[]>;
  stack: string[];
}[] = [
  {
    company: "Cactus Gaming",
    role: { pt: "Desenvolvedor Back-end", en: "Back-end Developer" },
    period: { pt: "dez 2025 — atual", en: "Dec 2025 — present" },
    location: { pt: "Nova Lima, MG · Híbrido", en: "Nova Lima, BR · Hybrid" },
    stack: ["Go", "PHP/Laravel", "Kafka", "Redis", "MySQL", "DynamoDB", "AWS", "PostgreSQL"],
    bullets: {
      pt: [
        "Back-end de plataforma B2B de iGaming multi-tenant para dezenas de operadoras, processando mais de 1 bilhão de requisições por minuto.",
        "Fluxos financeiros críticos — carteira, depósitos, saques e integração com PSPs — com foco em race conditions, atomicidade, idempotência e consistência transacional.",
        "Microserviço de KYC em Go, multi-tenant e multi-provider (Legitimuz, Serasa, Pay2Free), com registry + factory, verificação interativa e motor de risco.",
        "Camada de webhooks confiáveis (outbox, backoff, deduplicação, HMAC-SHA256) para entrega idempotente.",
        "Otimização de consultas analíticas no Apache Pinot, com roteamento entre Pinot/Databricks/MySQL e pré-agregação.",
      ],
      en: [
        "Back-end of a multi-tenant B2B iGaming platform serving dozens of operators, processing 1B+ requests per minute.",
        "Critical financial flows — wallet, deposits, withdrawals and PSP integration — focused on race conditions, atomicity, idempotency and transactional consistency.",
        "KYC microservice in Go, multi-tenant and multi-provider (Legitimuz, Serasa, Pay2Free), with registry + factory, interactive verification and a risk engine.",
        "Reliable webhook layer (outbox, backoff, deduplication, HMAC-SHA256) for idempotent delivery.",
        "Analytics query optimization on Apache Pinot, with routing across Pinot/Databricks/MySQL and pre-aggregation.",
      ],
    },
  },
  {
    company: "Petrus Software",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "set 2025 — dez 2025", en: "Sep 2025 — Dec 2025" },
    location: { pt: "Nova Lima, MG · Presencial", en: "Nova Lima, BR · On-site" },
    stack: ["Node.js", "PHP", "Nuxt.js", "Vue.js", "Next.js", "React"],
    bullets: {
      pt: [
        "Front-end de uma plataforma whitelabel de iGaming em Nuxt.js, com arquitetura voltada à personalização por cliente.",
        "Plataforma de ticketing em Next.js de ponta a ponta — criação e gestão de eventos, emissão/validação de ingressos e pagamentos (PIX e cartão).",
      ],
      en: [
        "Front-end of a white-label iGaming platform in Nuxt.js, architected for per-client customization.",
        "End-to-end ticketing platform in Next.js — event creation/management, ticket issuing/validation and payments (PIX and card).",
      ],
    },
  },
  {
    company: "Pratique Fitness",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "abr 2025 — set 2025", en: "Apr 2025 — Sep 2025" },
    location: { pt: "Remoto", en: "Remote" },
    stack: ["Node.js", "PHP", "Next.js", "React"],
    bullets: {
      pt: [
        "Checkout de pagamento do app — gateways, validação de dados sensíveis, cartão interativo, confirmação e tratamento de erros.",
        "Sistema financeiro de agendamento e autorização de pagamentos, com hierarquia de aprovação, dashboards e relatórios.",
        "Plataforma B2B empresas × praticantes e fluxo de onboarding do primeiro acesso.",
      ],
      en: [
        "App payment checkout — gateways, sensitive-data validation, interactive card, confirmation and error handling.",
        "Financial payment scheduling and authorization system, with approval hierarchy, dashboards and reports.",
        "B2B company × member platform and a first-run onboarding flow.",
      ],
    },
  },
  {
    company: "BP Tech",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "dez 2023 — abr 2025", en: "Dec 2023 — Apr 2025" },
    location: { pt: "Belo Horizonte, MG · Híbrido", en: "Belo Horizonte, BR · Hybrid" },
    stack: ["Node.js", "Vue.js", "React", "AWS (SQS/Lambda)"],
    bullets: {
      pt: [
        "Sistema de distribuição de carteira de cobrança gerenciando mais de 100 mil boletos bancários.",
        "Multi-cotações sobre grandes volumes de dados com SQS + Lambda para processamento assíncrono e escalável.",
        "Integração de débito automático com o gateway do Banco Itaú e sistema de comissões para corretores.",
      ],
      en: [
        "Collection-portfolio distribution system managing 100k+ bank slips (boletos).",
        "Multi-quote processing over large data volumes using SQS + Lambda for async, scalable workloads.",
        "Automatic-debit integration with Banco Itaú's gateway and a broker commission system.",
      ],
    },
  },
];

/* -------------------------------------------------------------- CASE STUDIES */
export const caseStudies: {
  title: L;
  summary: L;
  highlights: L<string[]>;
  stack: string[];
}[] = [
  {
    title: {
      pt: "Microserviço de KYC multi-provider",
      en: "Multi-provider KYC microservice",
    },
    summary: {
      pt: "Serviço de verificação de identidade em Go, multi-tenant, integrando múltiplos provedores por trás de uma interface única.",
      en: "Identity-verification service in Go, multi-tenant, integrating multiple providers behind a single interface.",
    },
    highlights: {
      pt: [
        "Registry + factory com configuração por tenant para trocar de provedor sem mudar o fluxo.",
        "Verificação interativa e motor de risco para decisões de aprovação.",
        "Webhooks confiáveis: outbox, backoff, deduplicação e HMAC-SHA256.",
      ],
      en: [
        "Registry + factory with per-tenant config to swap providers without changing the flow.",
        "Interactive verification and a risk engine driving approval decisions.",
        "Reliable webhooks: outbox, backoff, deduplication and HMAC-SHA256.",
      ],
    },
    stack: ["Go", "PostgreSQL", "MongoDB", "Redis", "Docker"],
  },
  {
    title: {
      pt: "Carteira digital & saques em alta concorrência",
      en: "Digital wallet & withdrawals at high concurrency",
    },
    summary: {
      pt: "Núcleo financeiro de plataforma B2B de iGaming: depósitos, saques e integração com PSPs sob volumetria extrema.",
      en: "Financial core of a B2B iGaming platform: deposits, withdrawals and PSP integration under extreme load.",
    },
    highlights: {
      pt: [
        "Idempotência ponta a ponta para evitar crédito/débito duplicado em retries.",
        "Atomicidade e consistência transacional com controle explícito de concorrência.",
        "Integração resiliente com múltiplos PSPs.",
      ],
      en: [
        "End-to-end idempotency to avoid double credit/debit on retries.",
        "Atomicity and transactional consistency with explicit concurrency control.",
        "Resilient integration with multiple PSPs.",
      ],
    },
    stack: ["PHP/Laravel", "MySQL", "Redis", "Kafka", "AWS"],
  },
  {
    title: {
      pt: "Otimização de analytics (Apache Pinot)",
      en: "Analytics optimization (Apache Pinot)",
    },
    summary: {
      pt: "Redução do tempo de resposta de dashboards de indicadores para dezenas de operadoras.",
      en: "Cut response time of KPI dashboards serving dozens of operators.",
    },
    highlights: {
      pt: [
        "Roteamento de queries entre Pinot, Databricks e MySQL conforme o caso de uso.",
        "Pré-agregação de métricas para consultas mais baratas e rápidas.",
        "Escolha do backend por latência e custo, sem alterar o consumidor dos dados.",
      ],
      en: [
        "Query routing across Pinot, Databricks and MySQL depending on the use case.",
        "Metric pre-aggregation for cheaper, faster queries.",
        "Backend chosen by latency and cost, transparent to the data consumer.",
      ],
    },
    stack: ["Apache Pinot", "Databricks", "MySQL"],
  },
];

/* -------------------------------------------------------------------- REPOS */
export const repos: { name: string; desc: L; url: string; tags: string[] }[] = [
  {
    name: "homelab",
    desc: {
      pt: "Homelab self-hosted gerenciado como código: Proxmox + Docker, reverse proxy, observabilidade e apps.",
      en: "Self-hosted homelab managed as code: Proxmox + Docker, reverse proxy, observability and apps.",
    },
    url: "https://github.com/jaovic/homelab",
    tags: ["Proxmox", "Docker", "IaC"],
  },
  {
    name: "Blog-API-Go-Keycloak",
    desc: {
      pt: "API REST em Go para blog multi-autor, com autenticação e autorização OIDC via Keycloak.",
      en: "Go REST API for a multi-author blog, with OIDC authentication and authorization via Keycloak.",
    },
    url: "https://github.com/jaovic/Blog-API-Go-Keycloak",
    tags: ["Go", "Keycloak", "OIDC"],
  },
  {
    name: "Bank-transactions",
    desc: {
      pt: "Simulação de banco em microserviços — depósitos e transferências entre clientes via Apache Kafka.",
      en: "Microservices bank simulation — deposits and transfers between customers via Apache Kafka.",
    },
    url: "https://github.com/jaovic/Bank-transactions",
    tags: ["Kafka", "Microservices", "Node.js"],
  },
  {
    name: "Nest-best-practices",
    desc: {
      pt: "CRUD em NestJS aplicando boas práticas de arquitetura limpa e organização de código.",
      en: "NestJS CRUD applying clean-architecture best practices and code organization.",
    },
    url: "https://github.com/jaovic/Nest-best-practices-and-architectures",
    tags: ["NestJS", "Prisma", "TypeScript"],
  },
];
