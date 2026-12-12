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
    "Desarrollo aplicaciones web Full-Stack (Next.js, React, TypeScript, Supabase) y aseguro la calidad en productos web y móviles mediante pruebas funcionales, Docker y WildFly.",
  bio: "Estudiante del 9no semestre de Ingeniería en Sistemas en UTEPSA con enfoque híbrido entre el desarrollo Web Full-Stack y el Aseguramiento de la Calidad (QA / DevSecOps). Combino la construcción de aplicaciones web modernas (frontend, backend y bases de datos) con pruebas funcionales web y móviles, contenerización y despliegue seguro.",
  location: "Santa Cruz de la Sierra, Bolivia",
  email: "ignaciolp002@gmail.com",
  phone: "+591 65907983",
  availability: "Disponible para roles de Web Full-Stack & QA Engineer",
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
  { label: "Perfil", value: "Web Full-Stack + QA", detail: "Next.js · Supabase · Testing" },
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
    imageSrc: "/images/projects/sanaia.svg",
    imageAlt:
      "Vista de SanaIA mostrando triaje médico conversacional con Zavu AI y mapa de hospitales con Leaflet GPS",
    deviceLabel: "sanaia.app · Web + IA + GPS",
    repoUrl: "https://github.com/ignaciolp002",
  },
  {
    id: "bolivia-health-id",
    title: "Bolivia Health ID",
    subtitle: "Ecosistema de Salud (Backend & QA Móvil)",
    role: "Backend Developer",
    metricBadge: "Backend + Seguridad · App Flutter",
    metricTone: "qa",
    summary:
      "Participación en el ecosistema digital de salud enfocado en la arquitectura del servidor, base de datos y validación funcional de la aplicación móvil desarrollada en Flutter.",
    highlights: [
      "Diseño y despliegue de la arquitectura de base de datos relacional y lógica del servidor.",
      "Integración de servicios backend garantizando la correcta comunicación y seguridad de los datos de usuarios.",
      "Pruebas funcionales y validación de flujos entre la aplicación móvil (Flutter) y los endpoints del servidor.",
    ],
    stack: ["SQL", "Backend APIs", "Arquitectura BD", "Seguridad", "QA Flutter"],
    imageSrc: "/images/projects/bolivia-health-id.svg",
    imageAlt:
      "Vista de Bolivia Health ID mostrando credencial móvil QR en Flutter, endpoints backend y matriz QA",
    deviceLabel: "bolivia-health-id · Backend & QA Móvil",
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
    imageSrc: "/images/projects/linea-verde.svg",
    imageAlt:
      "Vista de Línea Verde mostrando catálogo e-commerce y panel de pedidos en tiempo real con Supabase",
    deviceLabel: "linea-verde.web · E-commerce E2E",
    repoUrl: "https://github.com/ignaciolp002",
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend Web",
    subtitle: "Interfaces web modernas, responsivas y orientadas a producto",
    accent: "primary",
    items: [
      { name: "Next.js", level: "App Router · SSR/SSG" },
      { name: "React", level: "Componentes & Estado" },
      { name: "TypeScript", level: "Tipado estricto" },
      { name: "Tailwind CSS", level: "UI Design Systems" },
      { name: "Leaflet", level: "Mapas & Geolocalización" },
    ],
  },
  {
    id: "backend",
    title: "Backend / DB",
    subtitle: "Persistencia, lógica de servidor e integración de APIs e IA",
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
    subtitle: "Testing funcional web/móvil, contenedores y entornos empresariales",
    accent: "qa",
    items: [
      { name: "QA Web & Móvil", level: "Pruebas funcionales (incl. Flutter)" },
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
      "Diseño y ejecución de pruebas funcionales en aplicaciones web y móviles para validar flujos críticos antes de producción.",
      "Administración y verificación de entornos contenerizados con Docker para garantizar consistencia entre pruebas y despliegue.",
      "Despliegue, monitoreo y validación de aplicaciones empresariales sobre servidores de aplicaciones WildFly.",
      "Documentación de incidencias, pruebas de regresión y coordinación continua con el equipo de desarrollo bajo enfoque DevSecOps.",
    ],
    tags: ["Pruebas Funcionales", "QA Móvil & Web", "Docker", "WildFly", "DevSecOps"],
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
