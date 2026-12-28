// Editá únicamente este archivo para actualizar tus datos, proyectos o tecnologías

const PORTFOLIO_CONFIG = {
  name: "Santiago Muñoz",
  email: "santiago.ezequiel.munoz@gmail.com",
  githubUser: "santiimun",
  githubUrl: "https://github.com/santiimun",
  linkedinUrl: "https://www.linkedin.com/in/muñoz-santiago",
  cvUrl: "./assets/CV-Santiago-Muñoz.pdf",
};

const PILLARS = [
  {
    num: "01",
    title: "Quién sos y qué sabés hacer",
    desc: "Presentación clara, perfil orientado a Backend/Full Stack y tecnologías dominadas sin relleno.",
    preview: {
      rows: [
        ["Rol objetivo", "Trainee / Junior Backend o Full Stack"],
        ["Formación", "Tecnicatura Univ. en Programación (UTN Haedo)"],
        ["Ubicación", "Buenos Aires, Argentina (Remoto / Híbrido)"],
        ["Fortaleza", "APIs, bases de datos y aprendizaje iterativo"],
      ],
      note: "Tip: Un recruiter decide en segundos si tu perfil encaja con la búsqueda.",
    },
  },
  {
    num: "02",
    title: "Proyectos con explicación",
    desc: "No solo el código: qué problema resuelve, qué rol cumpliste y qué stack elegiste.",
    preview: {
      rows: [
        ["RepuSense", "Pipeline de scraping + enriquecimiento + IA (Python/FastAPI)"],
        ["Docu_Mind", "Chat con documentos Full Stack (React/Express/PostgreSQL)"],
        ["Spendly", "Aplicación web colaborativa de gestión"],
        ["Proyecto_Pescar", "Sistema de turnos con documentación y PRs en Git"],
      ],
      note: "Hacé clic en 'Ver arquitectura' en cada tarjeta de proyecto.",
    },
  },
  {
    num: "03",
    title: "Contacto que funcione",
    desc: "Correo, GitHub y LinkedIn visibles. Probalos en incógnito para asegurarte de que ninguno dé error.",
    preview: {
      rows: [
        ["Nombre", PORTFOLIO_CONFIG.name],
        ["Correo", PORTFOLIO_CONFIG.email],
        ["GitHub", `github.com/${PORTFOLIO_CONFIG.githubUser}`],
        ["LinkedIn", "Link directo al perfil actualizado"],
      ],
      note: "Probá todos los links desde una ventana incógnito antes de mandar el portfolio.",
    },
  },
  {
    num: "04",
    title: "Online y con README",
    desc: "Desplegado en la web (GitHub Pages / Vercel) con un repositorio prolijo y documentado.",
    preview: {
      rows: [
        ["Deploy", "GitHub Pages / Vercel / Render"],
        ["Control de versiones", "Conventional Commits & Pull Requests"],
        ["README.md", "Instalación, capturas y descripción clara"],
        ["Performance", "100% responsive y carga instantánea"],
      ],
      note: "Un buen README demuestra profesionalismo antes de abrir el código.",
    },
  },
];

const PROJECTS = [
  {
    title: "RepuSense",
    role: "Backend Developer",
    status: "Completado · Repo privado",
    summary: "Pipeline automatizado para scraping de negocios en Google Maps, enriquecimiento de contactos y resumen de reseñas negativas con IA.",
    problem: "Las agencias perdían horas buscando leads y analizando manualmente la reputación online de comercios locales.",
    solution: "Automatización con Playwright y httpx para extracción, expresiones regulares para detección de correos y Gemini API para resumir puntos de dolor.",
    stack: ["Python 3.13", "FastAPI", "Playwright", "Gemini API", "PostgreSQL", "Docker Compose", "Render"],
    repo: null,
  },
  {
    title: "Docu_Mind",
    role: "Full Stack Developer",
    status: "Completado",
    summary: "Aplicación web de chat inteligente con documentos que permite subir archivos y realizar consultas en lenguaje natural.",
    problem: "Revisar documentos extensos manualmente consume tiempo y dificulta encontrar información puntual.",
    solution: "Arquitectura cliente-servidor moderna con React + TypeScript en el frontend y Express + Prisma + PostgreSQL en el backend.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "Prisma", "PostgreSQL", "Multer"],
    repo: `https://github.com/${PORTFOLIO_CONFIG.githubUser}`,
  },
  {
    title: "Spendly",
    role: "Full Stack & Backend Developer",
    status: "Completado · Repo privado",
    summary: "Proyecto colaborativo orientado a la gestión moderna mediante una interfaz clara y un backend estructurado.",
    problem: "Necesidad de centralizar el registro y seguimiento de gastos con una experiencia rápida y ordenada.",
    solution: "Desarrollo en equipo aplicando ramas de características, revisión de código y arquitectura modular.",
    stack: ["JavaScript", "Node.js", "REST API", "SQL / NoSQL", "Git & GitHub"],
    repo: null,
  },
];

const TECH_STACK = [
  {
    category: "Backend",
    icon: "server",
    items: ["Python", "FastAPI", "Node.js", "Express", "NestJS", "C# / .NET"],
  },
  {
    category: "Frontend",
    icon: "layout",
    items: ["JavaScript", "TypeScript", "React", "Vite", "Tailwind CSS", "HTML / CSS"],
  },
  {
    category: "Bases de datos",
    icon: "database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Oracle PL/SQL", "Prisma ORM"],
  },
  {
    category: "DevOps & Tools",
    icon: "terminal",
    items: ["Git / GitHub", "Docker", "Docker Compose", "Render", "Playwright"],
  },
];
