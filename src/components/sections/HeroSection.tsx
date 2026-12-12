import {
  ArrowRight,
  Github,
  Linkedin,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Badge } from "@/components/ui/Badge";
import { SystemsCycleDiagram } from "./SystemsCycleDiagram";

const HERO_PILLARS = [
  {
    title: "Frontend Web",
    description:
      "Interfaces rápidas y accesibles con Next.js, React, TypeScript y Tailwind CSS.",
    href: "#stack",
  },
  {
    title: "Backend & Datos",
    description:
      "Arquitectura relacional SQL, APIs REST y persistencia en tiempo real con Supabase.",
    href: "#stack",
  },
  {
    title: "QA Web & Móvil",
    description:
      "Pruebas funcionales end-to-end y validación en aplicaciones web y móviles (Flutter).",
    href: "#experiencia",
  },
  {
    title: "Docker & WildFly",
    description:
      "Entornos reproducibles en contenedores y validación de despliegues en servidores Java.",
    href: "#experiencia",
  },
];

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border-subtle bg-dot-matrix"
    >
      <div
        className="pointer-events-none absolute -top-28 left-1/3 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 top-12 h-72 w-72 rounded-full bg-secondary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pb-16 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-primary sm:text-sm">
                <span className="text-text-secondary">— </span>
                boris@scz:~$ <span className="text-secondary">whoami</span>
              </span>
              <Badge tone="neutral">
                <MapPin className="h-3 w-3 text-primary" aria-hidden="true" />
                Santa Cruz, BO
              </Badge>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              Software Developer{" "}
              <span className="text-primary">&amp; QA Engineer</span>
              <span
                className="ml-2 inline-block h-[0.85em] w-[0.42em] translate-y-1 bg-secondary align-baseline animate-terminal-cursor"
                aria-hidden="true"
              />
            </h1>

            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-lg border border-highlight/35 bg-highlight/10 px-3.5 py-1.5 font-mono text-xs font-medium text-highlight sm:text-sm">
              <span>{PROFILE.name}</span>
              <span aria-hidden="true">·</span>
              <span>Web Full-Stack, Backend &amp; DevSecOps</span>
            </div>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {PROFILE.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#proyectos"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-canvas transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
              >
                Ver proyectos
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-6 py-3 text-sm font-semibold text-text-primary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surface-elevated active:scale-95"
              >
                Hablemos
              </a>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface/80 px-4 py-2.5 font-mono text-xs font-medium text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary active:scale-95"
                  aria-label="Perfil de GitHub"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface/80 px-4 py-2.5 font-mono text-xs font-medium text-text-secondary transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary active:scale-95"
                  aria-label="Perfil de LinkedIn"
                >
                  <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SystemsCycleDiagram />
          </div>
        </div>

        {/* 4-column systems capability strip inspired by the reference layout */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => (
            <a
              key={pillar.title}
              href={pillar.href}
              className="group block border-t border-border-subtle pt-4 transition-colors duration-200 hover:border-primary"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-text-primary transition-colors group-hover:text-primary">
                  {pillar.title}
                </h2>
                <ArrowRight
                  className="h-4 w-4 text-text-secondary transition-all duration-200 group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                {pillar.description}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
