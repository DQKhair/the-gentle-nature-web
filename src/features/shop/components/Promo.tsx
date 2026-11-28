import { Bottle } from "./Bottle";
import { buttonClass } from "./Button";
import { Reveal } from "./Reveal";

export function Promo() {
  return (
    <section id="uu-dai" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink to-leaf px-8 py-14 text-white md:px-16">
          <div className="blob top-[-20%] right-[-5%] h-80 w-80 bg-white/10" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="text-xs tracking-widest text-sun uppercase">Combo sạch da</span>
              <h2 className="font-display mt-3 text-3xl font-semibold md:text-5xl">
                Giảm 25% khi mua trọn bộ chăm da
              </h2>
              <p className="mt-4 max-w-md text-white/80">
                Sữa rửa mặt, tẩy tế bào chết, kem chấm mụn và chống nắng. Tặng kèm túi vải canvas.
              </p>
              <a href="#san-pham" className={`${buttonClass("sun")} mt-8`}>
                Nhận ưu đãi
              </a>
            </div>
            <div className="flex h-56 items-end justify-center gap-1">
              <Bottle shape="tube" color="#6cc4c4" className="float h-44" />
              <Bottle shape="jar" color="#e58fa8" className="float h-40 [animation-delay:-1.5s]" />
              <Bottle shape="tube" color="#f4c542" className="float h-48 [animation-delay:-3s]" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
