import {
  ArrowDown,
  Github,
  Linkedin,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { HERO_METRICS, PROFILE } from "@/data/portfolio";
import { Badge } from "@/components/ui/Badge";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border-subtle bg-grid-pattern"
    >
      <div
        className="pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="qa">
            <span
              className="h-2 w-2 rounded-full bg-secondary"
              aria-hidden="true"
            />
            {PROFILE.availability}
          </Badge>
          <Badge tone="neutral">
            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            {PROFILE.location}
          </Badge>
        </div>

        <div className="mt-8 max-w-4xl space-y-5">
          <p className="font-mono text-sm font-medium text-primary sm:text-base">
            Hola, soy {PROFILE.name}
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight text-text-primary sm:text-6xl">
            {PROFILE.headline}
          </h1>

          <p className="max-w-3xl text-lg leading-relaxed text-text-secondary sm:text-xl">
            {PROFILE.subheadline}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-canvas transition-all hover:bg-primary/90"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>

          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-surface px-5 py-3 text-sm font-semibold text-text-primary transition-all hover:border-primary/50 hover:bg-surface-elevated"
          >
            <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
            LinkedIn
          </a>

          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-xl border border-secondary/40 bg-secondary/10 px-5 py-3 font-mono text-sm font-medium text-secondary transition-all hover:bg-secondary/20"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Ver proyectos &amp; métricas
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-border-subtle bg-surface/90 p-5 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                  {metric.label}
                </span>
                <Sparkles
                  className="h-4 w-4 text-primary/70"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight text-text-primary">
                {metric.value}
              </p>
              <p className="mt-1 font-mono text-xs text-secondary">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
