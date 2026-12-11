export type Locale = "pt" | "en";
export type L<T = string> = Record<Locale, T>;

/* ------------------------------------------------------------------ PROFILE */
export const NAME = "João Victor Martins";
export const SHORT_NAME = "João Victor";
export const GITHUB_URL = "https://github.com/jaovic";
export const LINKEDIN_URL = "https://www.linkedin.com/in/joao-victor-martins-silva";
export const EMAIL = "j_victorfernandes@hotmail.com";
export const PHONE_DISPLAY = "+55 31 99704-2924";
export const WHATSAPP_URL = "https://wa.me/5531997042924";
export const CV_URL: L = {
  pt: "/cv-joao-victor-martins.pdf",
  en: "/cv-joao-victor-martins-en.pdf",
};

export const profile = {
  role: {
    pt: "Desenvolvedor Back-end",
    en: "Back-end Developer",
  },
  focus: {
    pt: "Fintech · Pagamentos · iGaming",
    en: "Fintech · Payments · iGaming",
  },
  location: { pt: "Belo Horizonte, MG · Brasil", en: "Belo Horizonte, Brazil" },
  headline: {
    pt: "Back-end para sistemas que movimentam dinheiro.",
    en: "Back-end for systems that move money.",
  },
  tagline: {
    pt: "Desde 2022 trabalho com transações bancárias, cobrança, checkout e carteira digital: sistemas em que um pedido processado duas vezes vira saldo errado para alguém.",
    en: "Since 2022 I've worked on bank transactions, billing, checkout and digital wallets: systems where a request processed twice becomes someone's wrong balance.",
  },
  summary: {
    pt: [
      "Sou desenvolvedor back-end e passei os últimos anos em sistemas que lidam com dinheiro.",
      "Comecei na QESH, validando e compensando transações PIX e TED em Node.js e TypeScript. Depois trabalhei na cobrança por boleto e no débito automático da Bem Protege, no checkout de pagamento da Pratique Fitness e, por último, na carteira digital de uma plataforma de iGaming usada por dezenas de operadoras, em PHP/Laravel e Go.",
      "O problema que mais aparece nesse tipo de sistema é o mesmo: garantir que um depósito ou saque não seja processado duas vezes e que dois pedidos ao mesmo tempo não deixem o saldo errado. Também trabalho no front-end quando o projeto pede, e me interesso por segurança da informação e LGPD.",
    ],
    en: [
      "I'm a back-end developer and I've spent the last few years on systems that handle money.",
      "I started at QESH, validating and clearing PIX and TED bank transfers in Node.js and TypeScript. Then I worked on boleto billing and automatic debit at Bem Protege, on the payment checkout at Pratique Fitness and, most recently, on the digital wallet of an iGaming platform used by dozens of operators, in PHP/Laravel and Go.",
      "The problem that keeps coming up in these systems is the same: making sure a deposit or withdrawal is never processed twice and that two simultaneous requests don't leave a wrong balance. I also work on the front-end when a project needs it, and I'm interested in information security and LGPD (Brazil's data protection law).",
    ],
  },
};

/* --------------------------------------------------------------- UI STRINGS */
export const ui = {
  nav: {
    expertise: { pt: "Especialidades", en: "Expertise" },
    work: { pt: "Casos", en: "Case studies" },
    experience: { pt: "Experiência", en: "Experience" },
    stack: { pt: "Stack", en: "Stack" },
    contact: { pt: "Contato", en: "Contact" },
  },
  hero: {
    available: {
      pt: "Disponível para novas oportunidades",
      en: "Available for new opportunities",
    },
    cta_contact: { pt: "Falar comigo", en: "Get in touch" },
    cta_cv: { pt: "Baixar CV", en: "Download CV" },
  },
  sections: {
    about: { pt: "Sobre", en: "About" },
    expertise: { pt: "O que eu resolvo", en: "What I solve" },
    work: { pt: "Estudos de caso", en: "Case studies" },
    experience: { pt: "Trajetória", en: "Experience" },
    stack: { pt: "Ferramentas do dia a dia", en: "Everyday toolbox" },
    credentials: { pt: "Formação & idiomas", en: "Education & languages" },
    repos: { pt: "No GitHub", en: "On GitHub" },
    contact: { pt: "Vamos conversar", en: "Let's talk" },
  },
  labels: {
    problem: { pt: "Desafio", en: "Challenge" },
    solution: { pt: "O que eu fiz", en: "What I did" },
    proprietary: {
      pt: "Código proprietário · descrição anonimizada",
      en: "Proprietary code · anonymized write-up",
    },
    viewRepo: { pt: "Ver repositório", en: "View repository" },
    allRepos: { pt: "Ver todos os repositórios", en: "See all repositories" },
    before: { pt: "Antes do código", en: "Before code" },
    education: { pt: "Formação", en: "Education" },
    certifications: { pt: "Certificações", en: "Certifications" },
    languages: { pt: "Idiomas", en: "Languages" },
    copy: { pt: "Copiar e-mail", en: "Copy email" },
    copied: { pt: "Copiado!", en: "Copied!" },
  },
  contact: {
    title: {
      pt: "Tem uma vaga de back-end?",
      en: "Hiring for a back-end role?",
    },
    body: {
      pt: "Estou disponível para vagas remotas, híbridas ou presenciais em Belo Horizonte. Pode me chamar por e-mail ou WhatsApp.",
      en: "I'm available for remote roles, or hybrid and on-site in Belo Horizonte. Reach me by email or WhatsApp.",
    },
  },
  footer: {
    built: {
      pt: "Feito com Next.js, React e Tailwind.",
      en: "Built with Next.js, React and Tailwind.",
    },
  },
} satisfies Record<string, Record<string, L>>;

/* ------------------------------------------------------------------ METRICS */
export const metrics: { value: L; label: L }[] = [
  {
    value: { pt: "4+ anos", en: "4+ years" },
    label: { pt: "de back-end em produção, desde 2022", en: "of production back-end, since 2022" },
  },
  {
    value: { pt: "Dezenas", en: "Dozens" },
    label: { pt: "de operadoras usando a mesma plataforma de iGaming", en: "of operators on the same iGaming platform" },
  },
  {
    value: { pt: "100 mil+", en: "100k+" },
    label: { pt: "boletos na carteira de cobrança da Bem Protege", en: "boletos in Bem Protege's billing portfolio" },
  },
  {
    value: { pt: "PIX e TED", en: "PIX & TED" },
    label: { pt: "transações validadas e compensadas na QESH", en: "transfers validated and cleared at QESH" },
  },
];

/* ---------------------------------------------------------------- EXPERTISE */
export type IconName =
  | "repeat"
  | "lock"
  | "webhook"
  | "layers"
  | "gauge"
  | "radio"
  | "shield";

export const expertise: { icon: IconName; title: L; desc: L }[] = [
  {
    icon: "repeat",
    title: { pt: "Idempotência", en: "Idempotency" },
    desc: {
      pt: "Depósitos e saques que não são creditados ou debitados duas vezes, mesmo quando o cliente repete o pedido ou o provedor de pagamento demora a responder.",
      en: "Deposits and withdrawals that are never credited or debited twice, even when the customer retries or the payment provider is slow to answer.",
    },
  },
  {
    icon: "lock",
    title: { pt: "Concorrência & atomicidade", en: "Concurrency & atomicity" },
    desc: {
      pt: "Pedidos simultâneos sobre o mesmo saldo tratados com transações e locks no banco, para que o valor final esteja sempre certo.",
      en: "Simultaneous requests on the same balance handled with database transactions and locks, so the final amount is always right.",
    },
  },
  {
    icon: "webhook",
    title: { pt: "Webhooks confiáveis", en: "Reliable webhooks" },
    desc: {
      pt: "Avisos para os sistemas das operadoras que chegam uma vez só, mesmo com falhas no caminho: padrão outbox, novas tentativas com intervalo crescente e assinatura HMAC.",
      en: "Notifications to operators' systems that arrive exactly once, even when something fails along the way: outbox pattern, retries with growing intervals and HMAC signing.",
    },
  },
  {
    icon: "layers",
    title: { pt: "Multi-tenant", en: "Multi-tenant" },
    desc: {
      pt: "Cada operadora com suas regras e seu provedor de verificação, sem duplicar o fluxo principal para cada uma.",
      en: "Each operator with its own rules and verification provider, without duplicating the main flow for each one.",
    },
  },
  {
    icon: "gauge",
    title: { pt: "Analytics rápido", en: "Fast analytics" },
    desc: {
      pt: "Dashboards mais rápidos escolhendo a base certa para cada consulta (Apache Pinot, Databricks ou MySQL) e deixando métricas pré-calculadas.",
      en: "Faster dashboards by picking the right store for each query (Apache Pinot, Databricks or MySQL) and keeping metrics pre-computed.",
    },
  },
  {
    icon: "radio",
    title: { pt: "Mensageria & async", en: "Messaging & async" },
    desc: {
      pt: "Processamento em fila para aguentar picos: Kafka na plataforma de iGaming e SQS com Lambda nas multi-cotações da Bem Protege.",
      en: "Queue-based processing to handle spikes: Kafka on the iGaming platform, and SQS with Lambda for Bem Protege's multi-quote engine.",
    },
  },
];

/* -------------------------------------------------------------- CASE STUDIES */
export const caseStudies: {
  tag: string;
  title: L;
  problem: L;
  solution: L<string[]>;
  stack: string[];
}[] = [
  {
    tag: "Cactus Gaming",
    title: {
      pt: "Carteira digital & saques em alta concorrência",
      en: "Digital wallet & withdrawals at high concurrency",
    },
    problem: {
      pt: "Dezenas de operadoras movimentando dinheiro na mesma plataforma ao mesmo tempo. Se dois pedidos chegam juntos ou um pedido é repetido, o saldo do jogador pode ficar errado.",
      en: "Dozens of operators moving money on the same platform at the same time. If two requests arrive together or one is retried, a player's balance can end up wrong.",
    },
    solution: {
      pt: [
        "Idempotência em cada depósito e saque, para que um pedido repetido não gere crédito ou débito em dobro.",
        "Controle de concorrência para que pedidos simultâneos sobre o mesmo saldo sejam aplicados um de cada vez.",
        "Integração com vários provedores de pagamento, tratando demora e falha de resposta sem perder o estado da transação.",
      ],
      en: [
        "Idempotency on every deposit and withdrawal, so a retried request never credits or debits twice.",
        "Concurrency control so simultaneous requests on the same balance are applied one at a time.",
        "Integration with several payment providers, handling slow or failed responses without losing the transaction's state.",
      ],
    },
    stack: ["PHP/Laravel", "MySQL", "Redis", "Kafka", "DynamoDB", "AWS"],
  },
  {
    tag: "Cactus Gaming",
    title: {
      pt: "Microserviço de KYC multi-provider em Go",
      en: "Multi-provider KYC microservice in Go",
    },
    problem: {
      pt: "Cada operadora precisava de um provedor de verificação de identidade diferente, com regras próprias e sem duplicar o fluxo.",
      en: "Each operator needed a different identity-verification provider, with its own rules, without duplicating the flow.",
    },
    solution: {
      pt: [
        "Um ponto único para escolher o provedor de cada operadora (Legitimuz, Serasa, Pay2Free), configurado por operadora.",
        "Fluxos de verificação interativa e um motor de regras de risco.",
        "Avisos de resultado para as operadoras com garantia de entrega única (outbox, novas tentativas e assinatura HMAC).",
      ],
      en: [
        "A single place that picks each operator's provider (Legitimuz, Serasa, Pay2Free), configured per operator.",
        "Interactive verification flows and a risk-rules engine.",
        "Result notifications to operators with exactly-once delivery (outbox, retries and HMAC signing).",
      ],
    },
    stack: ["Go", "PostgreSQL", "MongoDB", "Redis", "Docker"],
  },
  {
    tag: "Cactus Gaming",
    title: {
      pt: "Dashboards de indicadores mais rápidos",
      en: "Faster KPI dashboards",
    },
    problem: {
      pt: "Consultas analíticas pesadas deixavam lentos os dashboards que as operadoras usam no dia a dia.",
      en: "Heavy analytical queries were slowing down the dashboards operators rely on.",
    },
    solution: {
      pt: [
        "Otimização de consultas no Apache Pinot.",
        "Roteamento de queries entre Pinot, Databricks e MySQL conforme o caso de uso.",
        "Pré-agregação de métricas, reduzindo o tempo de resposta.",
      ],
      en: [
        "Query optimization on Apache Pinot.",
        "Query routing across Pinot, Databricks and MySQL by use case.",
        "Metric pre-aggregation, cutting response time.",
      ],
    },
    stack: ["Apache Pinot", "Databricks", "MySQL"],
  },
  {
    tag: "Petrus Software",
    title: {
      pt: "Plataforma de ticketing de ponta a ponta",
      en: "End-to-end ticketing platform",
    },
    problem: {
      pt: "Produto novo: vender, emitir e validar ingressos com pagamento integrado.",
      en: "A new product: sell, issue and validate tickets with integrated payments.",
    },
    solution: {
      pt: [
        "Criação e gestão de eventos.",
        "Emissão e validação de ingressos.",
        "Pagamentos com PIX e cartão de crédito.",
      ],
      en: [
        "Event creation and management.",
        "Ticket issuing and validation.",
        "Payments via PIX and credit card.",
      ],
    },
    stack: ["Next.js", "React", "Node.js"],
  },
];

/* --------------------------------------------------------------- EXPERIENCE */
export const experience: {
  company: string;
  role: L;
  period: L;
  location: L;
  note?: L;
  bullets: L<string[]>;
  stack: string[];
}[] = [
  {
    company: "Cactus Gaming",
    role: { pt: "Desenvolvedor Back-end", en: "Back-end Developer" },
    period: { pt: "dez 2025 — out 2026", en: "Dec 2025 — Oct 2026" },
    location: { pt: "Nova Lima, MG", en: "Nova Lima, Brazil" },
    note: {
      pt: "Contratado diretamente após a fase de parceria com a Petrus — a Cactus reteve o time.",
      en: "Hired directly after the Petrus partnership — Cactus retained the team.",
    },
    stack: ["PHP/Laravel", "Go", "Kafka", "Redis", "MySQL", "DynamoDB", "AWS", "Apache Pinot"],
    bullets: {
      pt: [
        "Back-end de plataforma B2B de iGaming multi-tenant que atende dezenas de operadoras independentes.",
        "Carteira, depósitos, saques e integração com provedores de pagamento, garantindo que pedidos repetidos ou simultâneos não deixem saldo errado.",
        "Microserviço de verificação de identidade (KYC) em Go, com um provedor diferente por operadora, regras de risco e avisos de resultado com entrega garantida.",
        "Otimização de analytics no Apache Pinot com roteamento entre Pinot, Databricks e MySQL.",
        "Sustentação: investigação de incidentes, correção de bugs e novas features do requisito à entrega.",
      ],
      en: [
        "Back-end of a multi-tenant B2B iGaming platform serving dozens of independent operators.",
        "Wallet, deposits, withdrawals and payment-provider integrations, making sure retried or simultaneous requests never leave a wrong balance.",
        "Identity verification (KYC) microservice in Go, with a different provider per operator, risk rules and guaranteed-delivery result notifications.",
        "Analytics optimization on Apache Pinot with routing across Pinot, Databricks and MySQL.",
        "Production support: incident investigation, bug fixing and new features from requirements to delivery.",
      ],
    },
  },
  {
    company: "Petrus Software",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "set 2025 — dez 2025", en: "Sep 2025 — Dec 2025" },
    location: { pt: "Nova Lima, MG", en: "Nova Lima, Brazil" },
    stack: ["Node.js", "PHP", "Nuxt.js", "Vue.js", "Next.js", "React"],
    bullets: {
      pt: [
        "Front-end de plataforma whitelabel de iGaming em Nuxt.js, pensada para personalização por cliente.",
        "Plataforma de ticketing em Next.js de ponta a ponta, com PIX e cartão.",
        "Atuação no produto de iGaming em parceria com a Cactus Gaming.",
      ],
      en: [
        "Front-end of a white-label iGaming platform in Nuxt.js, built for per-client customization.",
        "End-to-end ticketing platform in Next.js, with PIX and card payments.",
        "Worked on the iGaming product in partnership with Cactus Gaming.",
      ],
    },
  },
  {
    company: "Pratique Fitness",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "abr 2025 — set 2025", en: "Apr 2025 — Sep 2025" },
    location: { pt: "Belo Horizonte, MG", en: "Belo Horizonte, Brazil" },
    stack: ["Node.js", "PHP", "Next.js", "React"],
    bullets: {
      pt: [
        "Checkout de pagamento do app: gateways, validação de dados sensíveis, confirmação e tratamento de erros.",
        "Sistema financeiro de agendamento e autorização de pagamentos com hierarquia de aprovação e relatórios.",
        "Plataforma B2B entre empresas e praticantes e onboarding do primeiro acesso.",
      ],
      en: [
        "App payment checkout: gateways, sensitive-data validation, confirmation and error handling.",
        "Financial payment scheduling and authorization system with approval hierarchy and reports.",
        "B2B company × member platform and first-run onboarding.",
      ],
    },
  },
  {
    company: "Bem Protege Brasil",
    role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
    period: { pt: "dez 2023 — abr 2025", en: "Dec 2023 — Apr 2025" },
    location: { pt: "Belo Horizonte, MG", en: "Belo Horizonte, Brazil" },
    stack: ["Node.js", "Vue.js", "React", "AWS SQS", "AWS Lambda"],
    bullets: {
      pt: [
        "Distribuição de carteira de cobrança gerenciando mais de 100 mil boletos bancários.",
        "Multi-cotações sobre grandes volumes de dados com SQS + Lambda.",
        "Débito automático integrado ao gateway do Banco Itaú e sistema de comissões para corretores.",
      ],
      en: [
        "Collections-portfolio distribution managing 100k+ bank slips (boletos).",
        "Multi-quote processing over large data volumes with SQS + Lambda.",
        "Automatic debit integrated with Banco Itaú's gateway and a broker commission system.",
      ],
    },
  },
  {
    company: "QESH",
    role: { pt: "Desenvolvedor Back-end Node.js", en: "Back-end Developer (Node.js)" },
    period: { pt: "jan 2022 — abr 2023", en: "Jan 2022 — Apr 2023" },
    location: { pt: "Nova Lima, MG", en: "Nova Lima, Brazil" },
    stack: ["Node.js", "TypeScript", "Microservices", "JWT"],
    bullets: {
      pt: [
        "Validação, verificação e compensação de transações bancárias via TED e PIX em time de microsserviços.",
        "IAM interno: autenticação JWT, hierarquia de roles, permissões granulares e middleware de acesso.",
        "Código organizado em camadas (Clean Architecture), com testes unitários e de integração.",
      ],
      en: [
        "Validation, verification and clearing of TED and PIX bank transactions in a microservices team.",
        "Internal IAM: JWT auth, role hierarchy, granular permissions and access middleware.",
        "Layered code (Clean Architecture) with unit and integration tests.",
      ],
    },
  },
];

export const earlierCareer: L = {
  pt: "2015 – 2021 · Suporte técnico e redes na Horizontes Fibra (incluindo supervisão de equipe), além de vendas e atendimento — de onde vem meu cuidado com quem usa o sistema.",
  en: "2015 – 2021 · Technical support and networking at Horizontes Fibra (including team supervision), plus sales and customer service — where my care for the people using the system comes from.",
};

/* -------------------------------------------------------------------- STACK */
export const stackGroups: { title: L; items: string[] }[] = [
  {
    title: { pt: "Linguagens & frameworks", en: "Languages & frameworks" },
    items: ["Go", "PHP", "Laravel", "Node.js", "NestJS", "TypeScript"],
  },
  {
    title: { pt: "Dados", en: "Data" },
    items: ["MySQL", "PostgreSQL", "Redis", "DynamoDB", "MongoDB", "Apache Pinot", "Databricks"],
  },
  {
    title: { pt: "Mensageria & cloud", en: "Messaging & cloud" },
    items: ["Kafka", "AWS SQS", "AWS Lambda", "Docker", "Webhooks"],
  },
  {
    title: { pt: "Front-end", en: "Front-end" },
    items: ["React", "Next.js", "Vue.js", "Nuxt.js"],
  },
];

/* -------------------------------------------------------------- CREDENTIALS */
export const education: { school: string; course: L; period: string } = {
  school: "Faculdade Pitágoras",
  course: {
    pt: "Análise e Desenvolvimento de Sistemas",
    en: "Systems Analysis and Development",
  },
  period: "2018 — 2020",
};

export const certifications: L[] = [
  { pt: "Certificado de autoridade: PHP", en: "Authority certificate: PHP" },
  { pt: "Certificado de autoridade: JavaScript", en: "Authority certificate: JavaScript" },
  { pt: "LGPD", en: "LGPD (Brazilian data protection law)" },
  { pt: "Segurança da informação", en: "Information security" },
  { pt: "Mikrotik — do básico ao avançado", en: "Mikrotik — beginner to advanced" },
];

export const languages: { name: L; level: L }[] = [
  { name: { pt: "Português", en: "Portuguese" }, level: { pt: "Nativo", en: "Native" } },
  { name: { pt: "Espanhol", en: "Spanish" }, level: { pt: "Nativo / bilíngue", en: "Native / bilingual" } },
  { name: { pt: "Catalão", en: "Catalan" }, level: { pt: "Nativo / bilíngue", en: "Native / bilingual" } },
  { name: { pt: "Inglês", en: "English" }, level: { pt: "Básico", en: "Elementary" } },
];

/* -------------------------------------------------------------------- REPOS */
export const repos: { name: string; desc: L; url: string; tags: string[] }[] = [
  {
    name: "Bank-transactions",
    desc: {
      pt: "Simulação de banco em microsserviços — depósitos e transferências entre clientes via Apache Kafka.",
      en: "Microservices bank simulation — deposits and transfers between customers via Apache Kafka.",
    },
    url: "https://github.com/jaovic/Bank-transactions",
    tags: ["Kafka", "Microservices", "Node.js"],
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
    name: "homelab",
    desc: {
      pt: "Homelab self-hosted gerenciado como código: Proxmox + Docker, reverse proxy, observabilidade e apps.",
      en: "Self-hosted homelab managed as code: Proxmox + Docker, reverse proxy, observability and apps.",
    },
    url: "https://github.com/jaovic/homelab",
    tags: ["Proxmox", "Docker", "IaC"],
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
