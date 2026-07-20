type HeadingLevel = "h1" | "h2" | "h3";

interface SectionHeadingProps {
  title: string;
  description?: string;
  eyebrow?: string;
  as?: HeadingLevel;
  align?: "left" | "center";
}

/**
 * Naslov sekcije sa opcionim "eyebrow" tekstom i opisom.
 * `as` kontroliše nivo heading taga da bi se očuvala ispravna hijerarhija
 * (jedan <h1> po stranici, ostalo <h2>/<h3>).
 */
export default function SectionHeading({
  title,
  description,
  eyebrow,
  as = "h2",
  align = "left",
}: SectionHeadingProps) {
  const Heading = as;
  const alignClasses = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignClasses}`}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400">
          {eyebrow}
        </p>
      ) : null}
      <Heading className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </Heading>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-foreground/70">
          {description}
        </p>
      ) : null}
    </div>
  );
}
