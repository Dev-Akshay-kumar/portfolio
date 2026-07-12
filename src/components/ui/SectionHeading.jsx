import Reveal from "./Reveal";

export default function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  description,
  align = "left",
}) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "text-center mb-14" : "mb-14"}>
      {eyebrow && (
        <p className="font-mono text-sm text-brand mb-3">
          {index && <span className="text-muted mr-2">{index}</span>}
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-fg">
        {title} {accent && <span className="text-brand">{accent}</span>}
      </h2>
      {description && (
        <p
          className={`mt-4 text-muted max-w-2xl ${
            centered ? "mx-auto" : ""
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
