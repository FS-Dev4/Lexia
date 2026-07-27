import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={`mb-16 max-w-xl ${align === "center" ? "mx-auto text-center" : ""} ${className}`}>
      <span className={`eyebrow ${align === "center" ? "justify-center" : ""}`}>{eyebrow}</span>
      <h2 className="mt-5 font-serif text-[clamp(30px,3.4vw,44px)] font-medium leading-[1.1] text-navy">
        {title}
      </h2>
      {description ? <p className="mt-4 text-[17px] leading-relaxed text-muted">{description}</p> : null}
    </Reveal>
  );
}
