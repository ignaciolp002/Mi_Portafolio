"use client";

import { FormEvent, useState } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState<string>("");
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.message ??
            "No se pudo procesar tu mensaje. Puedes escribirme directamente por correo."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ??
          "Mensaje validado correctamente. También puedes contactarme directo por email o LinkedIn."
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setFeedback(
        "Error de conexión al enviar el formulario. Usa el enlace directo a mi correo."
      );
    }
  }

  return (
    <section id="contacto" className="bg-surface/30 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contacto"
          title="Construyamos software confiable juntos"
          description="¿Buscas un perfil que combine desarrollo Full-Stack con QA y DevSecOps? Escríbeme por el formulario o mediante mis canales directos."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-surface p-6">
              <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-primary">
                Canales Directos
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-surface-elevated/60 p-3.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-3 text-sm text-text-primary transition-colors hover:text-primary"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="truncate font-mono text-xs sm:text-sm">
                      {PROFILE.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border-subtle bg-surface px-2.5 py-1 font-mono text-xs text-text-secondary transition-colors hover:border-primary/40 hover:text-primary"
                    aria-label="Copiar correo electrónico"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-secondary" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copiar
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 rounded-xl border border-border-subtle bg-surface-elevated/60 p-3.5 font-mono text-sm text-text-primary transition-colors hover:border-primary/40 hover:text-primary"
                >
                  <Phone className="h-4 w-4 text-secondary" aria-hidden="true" />
                  {PROFILE.phone}
                </a>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated/60 py-3 text-sm font-medium text-text-primary transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated/60 py-3 text-sm font-medium text-text-primary transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-border-subtle bg-surface p-6 lg:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs font-medium text-text-secondary"
                >
                  Nombre
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Tu nombre o empresa"
                  className="w-full rounded-xl border border-border-subtle bg-canvas px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-primary focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs font-medium text-text-secondary"
                >
                  Correo electrónico
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="nombre@empresa.com"
                  className="w-full rounded-xl border border-border-subtle bg-canvas px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-xs font-medium text-text-secondary"
              >
                Mensaje
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Cuéntame sobre el proyecto, rol o colaboración..."
                className="w-full rounded-xl border border-border-subtle bg-canvas px-4 py-2.5 text-sm text-text-primary placeholder:text-text-secondary/50 focus:border-primary focus:outline-none"
              />
            </div>

            {feedback ? (
              <p
                role="status"
                className={`mt-4 rounded-xl border px-4 py-2.5 text-xs ${
                  status === "success"
                    ? "border-secondary/40 bg-secondary/10 text-secondary"
                    : "border-highlight/40 bg-highlight/10 text-highlight"
                }`}
              >
                {feedback}
              </p>
            ) : null}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}?subject=Contacto%20desde%20Portafolio`}
                className="font-mono text-xs text-text-secondary underline-offset-4 hover:text-primary hover:underline"
              >
                O abrir en tu cliente de correo →
              </a>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-canvas transition-all hover:bg-primary/90 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "submitting" ? "Enviando..." : "Enviar mensaje"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
