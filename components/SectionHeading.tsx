type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: Props) {
  return (
    <div
      className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-[32px] font-semibold leading-[1.15] tracking-tighter text-ink md:text-[40px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[17px] leading-relaxed text-muted">{subtitle}</p>
      )}
    </div>
  );
}
