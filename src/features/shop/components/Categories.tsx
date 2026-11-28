import { categories, getCategoryCover, type Product } from "../products";
import { tint } from "../theme";
import { Bottle } from "./Bottle";
import { ProductThumbnail } from "./ProductThumbnail";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";
import { SectionHeading } from "./SectionHeading";
import { TiltCard } from "./TiltCard";

/** Two columns on phones, three on tablets, six on desktop (max container 1152px). */
const COVER_SIZES =
  "(min-width: 1152px) 170px, (min-width: 1024px) 15vw, (min-width: 768px) 30vw, 45vw";

export function Categories({ products }: { products: Product[] }) {
  return (
    <section id="categories" className="mx-auto max-w-6xl px-5 py-20">
      <SectionHeading
        title="Mua theo danh mục"
        subtitle="Sản phẩm thiên nhiên cho tóc, da, cơ thể và việc nhà"
      />
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {categories.map((category, i) => {
          const cover = getCategoryCover(products, category.id);
          return (
            <li key={category.id}>
              <Reveal delay={i * 70} className="h-full">
                <TiltCard
                  glowColor={tint(category.color)}
                  className="h-full overflow-hidden rounded-3xl shadow-xs transition-shadow duration-300 hover:shadow-xl"
                >
                  <SectionLink
                    href="/#products"
                    className="group block h-full rounded-3xl p-3 text-center"
                    style={{ background: tint(category.color) }}
                  >
                    <div className="relative aspect-square overflow-hidden rounded-2xl">
                      {cover ? (
                        <ProductThumbnail
                          product={cover}
                          sizes={COVER_SIZES}
                          imageClassName="transition duration-500 ease-out group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Bottle
                            shape={category.shape}
                            color={category.color}
                            className="h-4/5"
                          />
                        </div>
                      )}
                    </div>
                    <div className="mt-3 text-sm font-semibold text-ink">
                      {category.name}
                    </div>
                    <div className="mt-1 text-xs text-muted">
                      {category.blurb}
                    </div>
                    <div className="mt-2 translate-y-1 text-[11px] font-semibold text-ink/70 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      Khám phá →
                    </div>
                  </SectionLink>
                </TiltCard>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
