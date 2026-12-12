interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-2xl space-y-3">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {`// ${eyebrow}`}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-text-secondary">
          {description}
        </p>
      ) : null}
    </div>
  );
}
