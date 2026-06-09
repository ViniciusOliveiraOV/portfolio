export const profile = {
  name: "Vinicius Oliveira",
  handle: "ViniciusOliveiraOV",
  role: "Desenvolvedor Back-End / Full-Stack",
  location: "São Paulo, Brasil",
  avatar: "https://avatars.githubusercontent.com/u/179736474?v=4",
  summary:
    "Construo APIs, automações e aplicações web com foco em regras de negócio, autenticação, bancos de dados e integrações.",
  github: "https://github.com/ViniciusOliveiraOV",
  linkedin: "https://www.linkedin.com/in/vin%C3%ADcius-oliveira-8a3885325/"
};

export const highlights = [
  "Python, JavaScript e TypeScript",
  "APIs REST, autenticação e permissões",
  "SQL Server, MySQL, PostgreSQL e SQLite",
  "Flask, Django, FastAPI, Node.js e Express"
];

export const techIcons: Record<
  string,
  {
    label: string;
    slug?: string;
    fallback: string;
  }
> = {
  Python: { label: "Python", slug: "python", fallback: "Py" },
  JavaScript: { label: "JavaScript", slug: "javascript", fallback: "JS" },
  TypeScript: { label: "TypeScript", slug: "typescript", fallback: "TS" },
  "Node.js": { label: "Node.js", slug: "nodedotjs", fallback: "N" },
  Express: { label: "Express", slug: "express", fallback: "Ex" },
  FastAPI: { label: "FastAPI", slug: "fastapi", fallback: "FA" },
  Flask: { label: "Flask", slug: "flask", fallback: "Fl" },
  Django: { label: "Django", slug: "django", fallback: "Dj" },
  React: { label: "React", slug: "react", fallback: "Re" },
  Vite: { label: "Vite", slug: "vite", fallback: "Vi" },
  PostgreSQL: { label: "PostgreSQL", slug: "postgresql", fallback: "Pg" },
  SQLite: { label: "SQLite", slug: "sqlite", fallback: "Sq" },
  MySQL: { label: "MySQL", slug: "mysql", fallback: "My" },
  "SQL Server": { label: "SQL Server", slug: "microsoftsqlserver", fallback: "SS" },
  JWT: { label: "JWT", slug: "jsonwebtokens", fallback: "JWT" },
  bcrypt: { label: "bcrypt", fallback: "bc" },
  Helmet: { label: "Helmet", fallback: "Hm" },
  "Rate limit": { label: "Rate limit", fallback: "RL" },
  Linux: { label: "Linux", slug: "linux", fallback: "Ln" },
  Bash: { label: "Bash", slug: "gnubash", fallback: "$_" },
  Git: { label: "Git", slug: "git", fallback: "Gt" },
  "REST APIs": { label: "REST APIs", slug: "openapiinitiative", fallback: "API" },
  Cron: { label: "Cron", fallback: "Cr" },
  Winston: { label: "Winston", fallback: "W" },
  Zod: { label: "Zod", slug: "zod", fallback: "Z" },
  Axios: { label: "Axios", slug: "axios", fallback: "Ax" },
  WebSockets: { label: "WebSockets", fallback: "WS" },
  HTML: { label: "HTML", slug: "html5", fallback: "H5" },
  CSS: { label: "CSS", slug: "css", fallback: "CSS" },
  "CI/CD": { label: "CI/CD", slug: "githubactions", fallback: "CI" }
};

export const stackGroups = [
  {
    title: "Back-end",
    items: ["Python", "Node.js", "Express", "FastAPI", "Flask", "Django"]
  },
  {
    title: "Front-end",
    items: ["React", "Vite", "JavaScript", "TypeScript", "HTML", "CSS"]
  },
  {
    title: "Dados",
    items: ["PostgreSQL", "SQLite", "MySQL", "SQL Server"]
  },
  {
    title: "Segurança e entrega",
    items: ["JWT", "bcrypt", "Helmet", "Rate limit", "Git", "CI/CD"]
  }
];

export const featuredProjects = [
  {
    name: "pixR",
    repo: "https://github.com/ViniciusOliveiraOV/pixR",
    label: "Automação financeira",
    summary:
      "Serviço em TypeScript para automatizar pagamentos PIX e boletos, com agendamento, retry, logs e estrutura de integração bancária.",
    impact:
      "Demonstra desenho de serviços, separação de responsabilidades, tipagem e preocupações de operação.",
    stack: ["TypeScript", "Node.js", "Cron", "Winston", "Zod", "Axios"]
  },
  {
    name: "TechSite",
    repo: "https://github.com/ViniciusOliveiraOV/TechSite",
    label: "Sistema web com auth",
    summary:
      "Aplicação para registrar e visualizar problemas de computador, com frontend React e backend Express usando SQLite.",
    impact:
      "Inclui JWT, bcrypt, controle de perfil admin, validação de entrada e cabeçalhos de segurança.",
    stack: ["React", "Vite", "Node.js", "Express", "SQLite", "JWT"]
  },
  {
    name: "chatApp",
    repo: "https://github.com/ViniciusOliveiraOV/chatApp",
    label: "Tempo real",
    summary:
      "Chat em tempo real com backend FastAPI, WebSockets, frontend React e persistência com PostgreSQL.",
    impact:
      "Mostra uso de comunicação bidirecional, integração front/back e modelagem básica de dados.",
    stack: ["Python", "FastAPI", "WebSockets", "React", "PostgreSQL"]
  },
  {
    name: "ErgoEduca",
    repo: "https://github.com/ViniciusOliveiraOV/ErgoEduca",
    label: "Projeto educacional",
    summary:
      "Website Flask para projeto de extensão sobre ergonomia, com páginas institucionais, formulário e recursos de leitura em voz alta.",
    impact:
      "Aplica desenvolvimento web a um contexto real, com conteúdo, responsividade e acessibilidade.",
    stack: ["Python", "Flask", "HTML", "CSS", "JavaScript"]
  }
];

export const labProjects = [
  {
    name: "CliEmailSender",
    repo: "https://github.com/ViniciusOliveiraOV/CliEmailSender",
    description: "CLI em Python para compactar projeto e enviar por e-mail."
  },
  {
    name: "newsRSSnotifier",
    repo: "https://github.com/ViniciusOliveiraOV/newsRSSnotifier",
    description: "Notificador desktop para feeds RSS em sistemas Linux."
  },
  {
    name: "api-auth",
    repo: "https://github.com/ViniciusOliveiraOV/api-auth",
    description: "Estudo de ACL, Passport, middlewares e Laravel 11."
  },
  {
    name: "JS-Mini-Projetos",
    repo: "https://github.com/ViniciusOliveiraOV/JS-Mini-Projetos",
    description: "Coleção de pequenos exercícios e interfaces em JavaScript."
  }
];
