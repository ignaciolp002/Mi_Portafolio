"use client";

import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

interface CycleNode {
  id: string;
  label: string;
  detail: string;
  x: number;
  y: number;
  labelAlign: "left" | "right" | "bottom" | "top";
}

const CYCLE_NODES: CycleNode[] = [
  {
    id: "model",
    label: "1. Modelo & BD",
    detail: "Diseño relacional SQL y arquitectura escalable antes de codificar.",
    x: 115,
    y: 42,
    labelAlign: "left",
  },
  {
    id: "frontend",
    label: "2. Frontend Web",
    detail: "Interfaces rápidas con Next.js, React, TypeScript y Tailwind CSS.",
    x: 245,
    y: 42,
    labelAlign: "right",
  },
  {
    id: "backend",
    label: "3. APIs & Lógica",
    detail: "Persistencia, auth y servicios seguros con Supabase, SQL y Python.",
    x: 300,
    y: 140,
    labelAlign: "right",
  },
  {
    id: "qa",
    label: "4. Pruebas QA",
    detail: "Pruebas funcionales web y móviles (incl. Flutter) antes de pasar a prod.",
    x: 245,
    y: 238,
    labelAlign: "bottom",
  },
  {
    id: "deploy",
    label: "5. Docker & WildFly",
    detail: "Contenedores reproducibles y validación sobre servidores empresariales.",
    x: 115,
    y: 238,
    labelAlign: "bottom",
  },
  {
    id: "monitor",
    label: "6. Mido y aseguro",
    detail: "Trazabilidad de incidencias, regresión y seguridad continua DevSecOps.",
    x: 60,
    y: 140,
    labelAlign: "left",
  },
];

const CROSS_LINKS: [number, number][] = [
  [0, 3],
  [1, 4],
  [2, 5],
  [0, 4],
  [1, 5],
];

export function SystemsCycleDiagram() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CYCLE_NODES.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeNode = CYCLE_NODES[activeIndex];

  return (
    <div className="relative rounded-2xl border border-border-subtle bg-surface/85 p-5 shadow-2xl shadow-black/40 backdrop-blur-sm">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-text-secondary">
          <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
          <span>workflow · dev + qa</span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-canvas/80 px-3 py-1 font-mono text-xs text-text-secondary transition-all hover:border-primary/50 hover:text-primary active:scale-95"
          aria-label={paused ? "Reanudar animación del ciclo" : "Pausar animación del ciclo"}
        >
          {paused ? (
            <>
              <Play className="h-3 w-3" aria-hidden="true" />
              Reanudar
            </>
          ) : (
            <>
              <Pause className="h-3 w-3" aria-hidden="true" />
              Pausar
            </>
          )}
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-[420px]">
        <svg
          viewBox="0 0 360 280"
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Diagrama interactivo del ciclo de desarrollo web, QA y despliegue"
        >
          {/* Cross connections */}
          {CROSS_LINKS.map(([fromIdx, toIdx]) => {
            const from = CYCLE_NODES[fromIdx];
            const to = CYCLE_NODES[toIdx];
            const isHighlighted = fromIdx === activeIndex || toIdx === activeIndex;
            return (
              <line
                key={`${from.id}-${to.id}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isHighlighted ? "rgba(56, 189, 248, 0.35)" : "rgba(148, 163, 184, 0.12)"}
                strokeWidth={isHighlighted ? 1.5 : 1}
                strokeDasharray="3 4"
              />
            );
          })}

          {/* Outer ring connections */}
          {CYCLE_NODES.map((node, index) => {
            const next = CYCLE_NODES[(index + 1) % CYCLE_NODES.length];
            const isActiveEdge = index === activeIndex;
            return (
              <line
                key={`edge-${node.id}`}
                x1={node.x}
                y1={node.y}
                x2={next.x}
                y2={next.y}
                stroke={isActiveEdge ? "#38bdf8" : "rgba(148, 163, 184, 0.28)"}
                strokeWidth={isActiveEdge ? 2 : 1.25}
                className="transition-all duration-300"
              />
            );
          })}

          {/* Interactive nodes */}
          {CYCLE_NODES.map((node, index) => {
            const isActive = index === activeIndex;
            const textAnchor =
              node.labelAlign === "left"
                ? "end"
                : node.labelAlign === "right"
                  ? "start"
                  : "middle";
            const dx =
              node.labelAlign === "left" ? -14 : node.labelAlign === "right" ? 14 : 0;
            const dy =
              node.labelAlign === "bottom" ? 24 : node.labelAlign === "top" ? -16 : 4;

            return (
              <g
                key={node.id}
                onClick={() => setActiveIndex(index)}
                className="cursor-pointer"
                data-cursor="interactive"
              >
                {isActive ? (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={16}
                    fill="rgba(56, 189, 248, 0.16)"
                    className="transition-all duration-300"
                  />
                ) : null}

                <circle
                  cx={node.x}
                  cy={node.y}
                  r={isActive ? 8 : 6}
                  fill={isActive ? "#10b981" : "#090d16"}
                  stroke={isActive ? "#38bdf8" : "#64748b"}
                  strokeWidth={2}
                  className="transition-all duration-300"
                />

                <text
                  x={node.x + dx}
                  y={node.y + dy}
                  textAnchor={textAnchor}
                  className={`font-mono text-[11px] transition-colors duration-300 ${
                    isActive ? "fill-text-primary font-semibold" : "fill-text-secondary"
                  }`}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2 rounded-xl border border-border-subtle/80 bg-canvas/85 px-4 py-3">
        <p className="font-mono text-xs text-primary">
          <span className="text-secondary">$</span> {activeNode.label}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
}
