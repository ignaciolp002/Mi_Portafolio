import React from "react";

type BadgeTone = "neutral" | "primary" | "qa" | "award";

interface BadgeProps {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const TONE_STYLES: Record<BadgeTone, string> = {
  neutral: "border-border-subtle bg-surface-elevated/80 text-text-secondary",
  primary: "border-primary/30 bg-primary/10 text-primary",
  qa: "border-secondary/30 bg-secondary/10 text-secondary",
  award: "border-highlight/40 bg-highlight/10 text-highlight",
};

export function Badge({ children, tone = "neutral", className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-medium tracking-tight ${TONE_STYLES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
