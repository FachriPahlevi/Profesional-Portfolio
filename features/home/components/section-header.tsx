type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-12 max-w-5xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      <p className="type-eyebrow">{eyebrow}</p>
      <h2 className="type-section-title mt-4">
        {title}
      </h2>
      {description ? (
        <p className="type-section-copy mt-5 max-w-3xl">
          {description}
        </p>
      ) : null}
    </div>
  );
}
