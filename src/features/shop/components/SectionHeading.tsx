import { Reveal } from "./Reveal";

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Reveal>
      <h2 className="font-display text-center text-3xl font-semibold text-ink md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-center text-muted">{subtitle}</p>}
    </Reveal>
  );
}
