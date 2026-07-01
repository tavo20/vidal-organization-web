interface SectionHeadingProps {
  tag?: string;
  title: string;
  description?: string;
  light?: boolean;
  centered?: boolean;
}

export function SectionHeading({
  tag,
  title,
  description,
  light = false,
  centered = true,
}: SectionHeadingProps) {
  return (
    <div className={`max-w-3xl ${centered ? "mx-auto text-center" : ""}`}>
      {tag && (
        <span
          className={`inline-block text-sm font-semibold tracking-wider uppercase ${
            light ? "text-gold-300" : "text-gold-600"
          }`}
        >
          {tag}
        </span>
      )}
      <h2
        className={`mt-2 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            light ? "text-white/70" : "text-navy-600"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
