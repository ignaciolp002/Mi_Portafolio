"use client";

import { useState } from "react";
import { ArrowRight, Menu, Terminal, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#stack", label: "Stack" },
  { href: "#experiencia", label: "Trayectoria" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle/80 bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <a
          href="#inicio"
          className="group inline-flex items-center gap-2.5 font-mono text-sm font-semibold tracking-tight text-text-primary transition-colors hover:text-primary"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/35 bg-primary/15 text-primary transition-transform duration-200 group-hover:scale-105 group-hover:border-primary">
            <Terminal className="h-4 w-4" aria-hidden="true" />
          </span>
          <span>{PROFILE.shortName}</span>
          <span className="hidden text-xs font-normal text-text-secondary sm:inline">
            · Sistemas &amp; QA
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 rounded-full border border-border-subtle/70 bg-surface/60 px-2 py-1 md:flex"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-text-secondary transition-all duration-200 hover:bg-surface-elevated hover:text-text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contacto"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-canvas transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
          >
            Hablemos
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-border-subtle bg-surface p-2 text-text-secondary transition-colors hover:text-text-primary md:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen ? (
        <nav
          className="border-t border-border-subtle bg-surface px-4 py-4 md:hidden"
          aria-label="Navegación móvil"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-elevated hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
