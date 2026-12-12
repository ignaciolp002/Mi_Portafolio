import { ArrowUpRight, Award, CheckCircle2, ShieldCheck } from "lucide-react";
import { ProjectItem } from "@/types/portfolio";
import { Badge } from "./Badge";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const MetricIcon =
    project.metricTone === "award"
      ? Award
      : project.metricTone === "qa"
        ? ShieldCheck
        : CheckCircle2;

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-surface-elevated">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <Badge tone={project.metricTone}>
            <MetricIcon className="h-3.5 w-3.5" aria-hidden="true" />
            {project.metricBadge}
          </Badge>
          <span className="font-mono text-xs text-text-secondary">
            {project.role}
          </span>
        </div>

        <h3 className="text-xl font-bold tracking-tight text-text-primary transition-colors group-hover:text-primary">
          {project.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-primary/90">
          {project.subtitle}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-text-secondary">
          {project.summary}
        </p>

        <ul className="mt-4 space-y-2 border-t border-border-subtle/80 pt-4">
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
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-border-subtle/80 pt-4">
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <Badge key={tech} tone="neutral">
              {tech}
            </Badge>
          ))}
        </div>

        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-1.5 font-mono text-xs font-medium text-primary transition-colors hover:text-text-primary"
          >
            Ver perfil y repositorios en GitHub
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
