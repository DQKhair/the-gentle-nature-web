import { categories } from "../products";
import { tint } from "../theme";
import { Bottle } from "./Bottle";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Categories() {
  return (
    <section id="danh-muc" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading title="Mua theo danh mục" subtitle="Sáu nhóm sản phẩm cho tóc, da và cơ thể" />
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((category, i) => (
          <li key={category.id}>
            <Reveal delay={i * 80}>
              <a
                href="#san-pham"
                className="group block rounded-3xl p-4 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                style={{ background: tint(category.color) }}
              >
                <Bottle
                  shape={category.shape}
                  color={category.color}
                  className="mx-auto h-28 transition duration-500 group-hover:scale-110 group-hover:-rotate-6"
                />
                <div className="mt-3 text-sm font-semibold text-ink">{category.name}</div>
                <div className="mt-1 text-xs text-muted">{category.blurb}</div>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
