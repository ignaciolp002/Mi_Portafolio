import { Briefcase, GraduationCap, Languages } from "lucide-react";
import { EDUCATION, EXPERIENCES, PROFILE } from "@/data/portfolio";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experiencia" className="border-b border-border-subtle py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Trayectoria"
          title="Experiencia profesional y formación académica"
          description="Combinación de práctica real en aseguramiento de la calidad y formación universitaria en Ingeniería en Sistemas."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-sm font-semibold text-secondary">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Experiencia Laboral
            </div>

            {EXPERIENCES.map((exp) => (
              <article
                key={exp.id}
                className="rounded-2xl border border-border-subtle bg-surface p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-bold text-text-primary">
                      {exp.role}
                    </h3>
                    <p className="mt-1 font-medium text-primary">
                      {exp.organization} ·{" "}
                      <span className="text-text-secondary">{exp.location}</span>
                    </p>
                  </div>
                  <Badge tone="qa">{exp.period}</Badge>
                </div>

                <ul className="mt-5 space-y-2.5 border-t border-border-subtle pt-4">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <Badge key={tag} tone="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-sm font-semibold text-primary">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Formación Académica
            </div>

            <div className="space-y-4">
              {EDUCATION.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-2xl border border-border-subtle bg-surface p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-text-primary">
                      {edu.institution}
                    </h3>
                    <span className="font-mono text-xs text-primary">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-text-primary/90">
                    {edu.degree}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                    {edu.details}
                  </p>
                </article>
              ))}
            </div>

            <div className="rounded-2xl border border-border-subtle bg-surface p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-text-primary">
                <Languages className="h-4 w-4 text-primary" aria-hidden="true" />
                Aptitudes e Idiomas
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILE.softSkills.map((skill) => (
                  <Badge key={skill} tone="neutral">
                    {skill}
                  </Badge>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-4 border-t border-border-subtle pt-3 text-xs text-text-secondary">
                {PROFILE.languages.map((lang) => (
                  <span key={lang.name}>
                    <strong className="text-text-primary">{lang.name}:</strong>{" "}
                    {lang.level}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
