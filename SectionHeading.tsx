type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <span className="font-mono text-xs uppercase tracking-[0.2em] text-teal">
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-semibold text-mist sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-mist-dim">
          {description}
        </p>
      )}
    </div>
  );
}
