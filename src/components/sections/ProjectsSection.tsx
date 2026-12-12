"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Maximize2,
  Pause,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectItem } from "@/types/portfolio";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";

function ProjectWindowFrame({
  project,
  onExpand,
}: {
  project: ProjectItem;
  onExpand: (project: ProjectItem) => void;
}) {
  return (
    <div
      data-cursor="preview"
      onClick={() => onExpand(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onExpand(project);
        }
      }}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl shadow-black/50 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
      aria-label={`Ampliar vista previa de ${project.title}`}
    >
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-border-subtle bg-canvas/90 px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
        </div>

        <span className="truncate font-mono text-[11px] text-text-secondary">
          {project.deviceLabel}
        </span>

        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-primary opacity-80 transition-opacity group-hover:opacity-100">
          <Maximize2 className="h-3 w-3" aria-hidden="true" />
          <span className="hidden sm:inline">Ampliar</span>
        </span>
      </div>

      {/* Preview Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-canvas">
        <Image
          src={project.imageSrc}
          alt={project.imageAlt}
          width={960}
          height={540}
          unoptimized
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!autoPlay || lightboxProject) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 4800);
    return () => window.clearInterval(interval);
  }, [autoPlay, lightboxProject]);

  useEffect(() => {
    if (!lightboxProject) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxProject(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxProject]);

  const activeProject = PROJECTS[activeIndex];

  return (
    <section id="proyectos" className="border-b border-border-subtle py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Proyectos Destacados"
          title="Sistemas en acción, de punta a punta"
          description="Explora la vista previa interactiva de cada sistema junto con su arquitectura, rol técnico e impacto."
        />

        {/* Interactive Featured Stage inspired by the "En movimiento" carousel */}
        <div className="mb-20 rounded-3xl border border-border-subtle bg-surface/70 p-5 sm:p-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-secondary">
                  {`0${activeIndex + 1} / 0${PROJECTS.length} · EN MOVIMIENTO`}
                </span>
                <button
                  type="button"
                  onClick={() => setAutoPlay((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-canvas px-3 py-1 font-mono text-xs text-text-secondary transition-all hover:border-primary/50 hover:text-primary active:scale-95"
                >
                  {autoPlay ? (
                    <>
                      <Pause className="h-3 w-3" aria-hidden="true" />
                      Pausar
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" aria-hidden="true" />
                      Reanudar
                    </>
                  )}
                </button>
              </div>

              <h3 className="mt-4 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-primary">
                {activeProject.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                {activeProject.summary}
              </p>

              {/* Project Tabs */}
              <div className="mt-6 flex flex-wrap gap-2">
                {PROJECTS.map((proj, index) => {
                  const isCurrent = index === activeIndex;
                  return (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(index);
                        setAutoPlay(false);
                      }}
                      className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-all duration-200 active:scale-95 ${
                        isCurrent
                          ? "border-primary bg-primary text-canvas font-semibold"
                          : "border-border-subtle bg-canvas text-text-secondary hover:border-primary/40 hover:text-text-primary"
                      }`}
                    >
                      {proj.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ProjectWindowFrame
                project={activeProject}
                onExpand={setLightboxProject}
              />
            </div>
          </div>
        </div>

        {/* Alternating Split Case Studies */}
        <div className="space-y-20">
          {PROJECTS.map((project, index) => {
            const MetricIcon =
              project.metricTone === "award"
                ? Award
                : project.metricTone === "qa"
                  ? ShieldCheck
                  : CheckCircle2;
            const reverseOrder = index % 2 === 1;

            return (
              <article
                key={project.id}
                className="grid items-center gap-10 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 ${
                    reverseOrder ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Badge tone={project.metricTone}>
                      <MetricIcon className="h-3.5 w-3.5" aria-hidden="true" />
                      {project.metricBadge}
                    </Badge>
                    <span className="font-mono text-xs text-text-secondary">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="mt-4 text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {project.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-border-subtle pt-4">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-text-secondary"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech} tone="neutral">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {project.repoUrl ? (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 font-mono text-xs font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary hover:text-canvas active:scale-95"
                      >
                        Ver en GitHub
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                      <button
                        type="button"
                        onClick={() => setLightboxProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface px-4 py-2 font-mono text-xs text-text-secondary transition-all hover:border-primary/40 hover:text-text-primary active:scale-95"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Ver captura
                      </button>
                    </div>
                  ) : null}
                </div>

                <div
                  className={`lg:col-span-7 ${
                    reverseOrder ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <ProjectWindowFrame
                    project={project}
                    onExpand={setLightboxProject}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for full-size project preview */}
      {lightboxProject ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightboxProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Vista ampliada de ${lightboxProject.title}`}
        >
          <div
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border-subtle bg-canvas px-5 py-3">
              <div>
                <p className="font-mono text-sm font-bold text-text-primary">
                  {lightboxProject.title}
                </p>
                <p className="font-mono text-xs text-text-secondary">
                  {lightboxProject.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface text-text-secondary transition-colors hover:border-primary/50 hover:text-text-primary"
                aria-label="Cerrar vista ampliada"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-canvas p-2 sm:p-4">
              <Image
                src={lightboxProject.imageSrc}
                alt={lightboxProject.imageAlt}
                width={960}
                height={540}
                unoptimized
                className="h-auto w-full rounded-xl border border-border-subtle object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
