import type { Benefit } from "../products";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function ProductBenefits({ benefits }: { benefits: Benefit[] }) {
  if (!benefits.length) return null;
  return (
    <section
      aria-labelledby="benefits"
      className="mx-auto max-w-6xl px-5 py-14"
    >
      <SectionHeading id="benefits" title="Công dụng nổi bật" />
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit, i) => (
          <li key={benefit.title}>
            <Reveal delay={i * 90} className="h-full">
              <div className="group h-full rounded-3xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cream font-display text-lg font-semibold text-brand transition duration-500 group-hover:scale-110 group-hover:rotate-6"
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-4 font-semibold text-ink">{benefit.title}</h3>
                {benefit.text && (
                  <p className="mt-2 text-sm text-muted">{benefit.text}</p>
                )}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
