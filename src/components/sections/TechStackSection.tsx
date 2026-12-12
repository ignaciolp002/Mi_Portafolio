import { Code2, Database, ShieldCheck } from "lucide-react";
import { TECH_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackCategoryId } from "@/types/portfolio";

const CATEGORY_ICON: Record<StackCategoryId, typeof Code2> = {
  frontend: Code2,
  backend: Database,
  qa: ShieldCheck,
};

const ACCENT_RING: Record<"primary" | "secondary" | "qa", string> = {
  primary: "border-primary/30 bg-primary/10 text-primary",
  secondary: "border-highlight/30 bg-highlight/10 text-highlight",
  qa: "border-secondary/30 bg-secondary/10 text-secondary",
};

export function TechStackSection() {
  return (
    <section
      id="stack"
      className="border-b border-border-subtle bg-surface/30 py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Stack Técnico"
          title="Desarrollo Web Full-Stack combinado con QA & DevSecOps"
          description="Tecnologías organizadas por capa: desarrollo web (frontend, backend y bases de datos) junto a testing funcional web/móvil y despliegue."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {TECH_CATEGORIES.map((category) => {
            const Icon = CATEGORY_ICON[category.id];
            return (
              <div
                key={category.id}
                className="rounded-2xl border border-border-subtle bg-surface p-6"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${ACCENT_RING[category.accent]}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text-primary">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {category.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle/80 bg-surface-elevated/60 px-3.5 py-2.5"
                    >
                      <span className="font-mono text-sm font-medium text-text-primary">
                        {tech.name}
                      </span>
                      <span className="text-right text-xs text-text-secondary">
                        {tech.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
