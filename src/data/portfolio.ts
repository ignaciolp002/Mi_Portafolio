import {
  EducationItem,
  ExperienceItem,
  ProfileData,
  ProjectItem,
  TechCategory,
} from "@/types/portfolio";

export const PROFILE: ProfileData = {
  name: "Boris Ignacio Lucuy Peralta",
  shortName: "Boris Lucuy",
  headline: "Software Developer & QA Engineer",
  subheadline:
    "Desarrollo aplicaciones Full-Stack (Next.js, React, Flutter, Supabase) y aseguro su calidad, estabilidad y despliegue mediante pruebas funcionales, Docker y WildFly.",
  bio: "Estudiante del 9no semestre de Ingeniería en Sistemas en UTEPSA con enfoque híbrido entre el desarrollo Full-Stack y el Aseguramiento de la Calidad (QA / DevSecOps). Combino la construcción de productos web y móviles escalables con prácticas de verificación funcional, contenerización y despliegue seguro.",
  location: "Santa Cruz de la Sierra, Bolivia",
  email: "ignaciolp002@gmail.com",
  phone: "+591 65907983",
  availability: "Disponible para proyectos y oportunidades Full-Stack / QA",
  links: {
    github: "https://github.com/ignaciolp002",
    // Verifica y ajusta tu slug exacto de LinkedIn si es diferente
    linkedin: "https://www.linkedin.com/in/boris-ignacio-lucuy-peralta",
  },
  softSkills: [
    "Resolución de problemas",
    "Trabajo en equipo",
    "Aprendizaje rápido",
    "Organización",
    "Comunicación efectiva",
  ],
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Básico técnico" },
  ],
};

export const HERO_METRICS = [
  { label: "Hackathon", value: "1.er Lugar", detail: "Cursor Buildathon Bolivia" },
  { label: "Experiencia", value: "QA & DevSecOps", detail: "Tesabiz · Docker & WildFly" },
  { label: "Perfil", value: "Full-Stack + QA", detail: "Next.js · Flutter · Supabase" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "sanaia",
    title: "SanaIA",
    subtitle: "Asistente de Triaje Médico con IA & Geolocalización",
    role: "Full-Stack Developer",
    metricBadge: "1.er Lugar · Cursor Buildathon Bolivia",
    metricTone: "award",
    summary:
      "Plataforma web ganadora del primer lugar por su impacto social y ejecución técnica Full-Stack, orientada a orientar pacientes en tiempo real mediante inteligencia artificial y mapas.",
    highlights: [
      "Motor conversacional de triaje médico en tiempo real integrado con la API de Zavu AI.",
      "Persistencia estructurada de sesiones y evaluaciones clínicas utilizando Supabase.",
      "Geolocalización interactiva con Leaflet GPS para ubicar hospitales y centros cercanos.",
    ],
    stack: [
      "Next.js 14",
      "TypeScript",
      "React",
      "Supabase",
      "Leaflet",
      "Zavu AI",
      "Tailwind CSS",
    ],
    repoUrl: "https://github.com/ignaciolp002",
  },
  {
    id: "bolivia-health-id",
    title: "Bolivia Health ID",
    subtitle: "Aplicación Móvil del Ecosistema de Salud",
    role: "Flutter & Backend Developer",
    metricBadge: "Mobile + Backend · Seguridad de Datos",
    metricTone: "qa",
    summary:
      "Ecosistema digital de salud diseñado para conectar pacientes y servicios médicos con una arquitectura de datos robusta y comunicación protegida entre cliente móvil y servidor.",
    highlights: [
      "Desarrollo de interfaces móviles multiplataforma con Flutter orientadas a usabilidad médica.",
      "Diseño y despliegue de la arquitectura de base de datos relacional y lógica del servidor.",
      "Integración de servicios backend priorizando la integridad y seguridad de datos sensibles.",
    ],
    stack: ["Flutter", "SQL", "Backend APIs", "Arquitectura BD", "Seguridad"],
    repoUrl: "https://github.com/ignaciolp002",
  },
  {
    id: "linea-verde",
    title: "Línea Verde",
    subtitle: "Plataforma Web de E-commerce",
    role: "Full-Stack Developer",
    metricBadge: "Flujo E2E · Cliente & Operador",
    metricTone: "primary",
    summary:
      "Tienda en línea dinámica enfocada en ofrecer una experiencia fluida de compra y gestión operativa centralizada sobre base de datos en tiempo real.",
    highlights: [
      "Catálogo interactivo de productos con filtrado dinámico y arquitectura modular en React.",
      "Implementación del flujo completo de compras, carrito y registro de órdenes en Supabase.",
      "Panel de control de pedidos para la coordinación directa entre cliente final y operador.",
    ],
    stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    repoUrl: "https://github.com/ignaciolp002",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend / Mobile",
    subtitle: "Interfaces web modernas y aplicaciones móviles multiplataforma",
    accent: "primary",
    items: [
      { name: "Next.js", level: "App Router · SSR/SSG" },
      { name: "React", level: "Componentes & Estado" },
      { name: "TypeScript", level: "Tipado estricto" },
      { name: "Flutter", level: "Apps móviles multiplataforma" },
      { name: "Tailwind CSS", level: "UI Design Systems" },
      { name: "Leaflet", level: "Mapas & Geolocalización" },
    ],
  },
  {
    id: "backend",
    title: "Backend / DB",
    subtitle: "Persistencia, APIs e integración de inteligencia artificial",
    accent: "secondary",
    items: [
      { name: "Supabase", level: "Postgres, Auth & Realtime" },
      { name: "SQL", level: "Modelado y consultas relacionales" },
      { name: "Python", level: "Scripting y lógica backend" },
      { name: "APIs REST", level: "Integración de servicios" },
      { name: "Zavu AI / LLMs", level: "Asistentes y triaje con IA" },
    ],
  },
  {
    id: "qa",
    title: "QA & Seguridad",
    subtitle: "Calidad de software, contenedores y entornos empresariales",
    accent: "qa",
    items: [
      { name: "Pruebas Funcionales", level: "Validación E2E & regresión" },
      { name: "Docker", level: "Contenerización de entornos" },
      { name: "WildFly", level: "Servidores de aplicaciones Java" },
      { name: "Seguridad de Datos", level: "Validación e integridad" },
      { name: "Git & GitHub", level: "Flujos con ramas y PRs" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "tesabiz",
    role: "Pasante de Aseguramiento de la Calidad (QA & DevSecOps)",
    organization: "Tesabiz",
    period: "Experiencia Actual",
    location: "Santa Cruz de la Sierra, Bolivia",
    badge: "QA · Docker · WildFly",
    highlights: [
      "Diseño y ejecución de pruebas funcionales para validar flujos críticos de negocio antes de su paso a producción.",
      "Administración y verificación de entornos contenerizados con Docker para garantizar consistencia entre pruebas y despliegue.",
      "Despliegue, monitoreo y validación de aplicaciones empresariales sobre servidores de aplicaciones WildFly.",
      "Documentación de incidencias, pruebas de regresión y coordinación continua con el equipo de desarrollo bajo enfoque DevSecOps.",
    ],
    tags: ["Pruebas Funcionales", "Docker", "WildFly", "QA", "DevSecOps"],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "utepsa",
    degree: "Ingeniería en Sistemas (9no Semestre)",
    institution: "Universidad UTEPSA",
    period: "Febrero 2022 – Presente",
    location: "Santa Cruz de la Sierra, Bolivia",
    details:
      "Formación en ingeniería de software, arquitectura de bases de datos, redes, seguridad informática y desarrollo de sistemas.",
  },
  {
    id: "don-bosco",
    degree: "Bachiller en Humanidades",
    institution: "Colegio Don Bosco",
    period: "2020",
    location: "Santa Cruz de la Sierra, Bolivia",
    details: "Formación integral orientada a ciencias, tecnología y trabajo colaborativo.",
  },
];
