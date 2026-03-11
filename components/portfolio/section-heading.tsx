type SectionHeadingProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--soft)]">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-4xl leading-none text-[var(--foreground)] sm:text-5xl"
      >
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
        {description}
      </p>
    </div>
  );
}
