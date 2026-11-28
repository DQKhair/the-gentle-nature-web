import { categories } from "../products";
import { tint } from "../theme";
import { Bottle } from "./Bottle";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { TiltCard } from "./TiltCard";

export function Categories() {
  return (
    <section id="danh-muc" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading title="Mua theo danh mục" subtitle="Sáu nhóm sản phẩm cho tóc, da và cơ thể" />
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((category, i) => (
          <li key={category.id}>
            <Reveal delay={i * 70}>
              <TiltCard
                glowColor={tint(category.color)}
                className="overflow-hidden rounded-3xl shadow-xs transition-shadow duration-300 hover:shadow-xl"
              >
                <a
                  href="#san-pham"
                  className="group block rounded-3xl p-4 text-center"
                  style={{ background: tint(category.color) }}
                >
                  <Bottle
                    shape={category.shape}
                    color={category.color}
                    className="mx-auto h-28 transition duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:-rotate-6"
                  />
                  <div className="mt-3 text-sm font-semibold text-ink">{category.name}</div>
                  <div className="mt-1 text-xs text-muted">{category.blurb}</div>
                  <div className="mt-2 translate-y-1 text-[11px] font-semibold text-ink/70 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Khám phá →
                  </div>
                </a>
              </TiltCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
