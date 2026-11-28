"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SPRING_SNAPPY } from "../motion";
import { Bottle } from "./Bottle";
import { buttonClass } from "./Button";
import { Reveal } from "./Reveal";

export function Promo() {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const centerY = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section ref={ref} id="uu-dai" className="mx-auto max-w-6xl px-5 py-20">
      <Reveal direction="scale">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-ink to-leaf px-8 py-14 text-white shadow-xl md:px-16">
          <div className="blob top-[-20%] right-[-5%] h-80 w-80 bg-white/10" aria-hidden="true" />
          <div
            className="blob bottom-[-25%] left-[-10%] h-64 w-64 bg-sun/15 [animation-delay:-6s]"
            aria-hidden="true"
          />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
            <div>
              <span className="text-xs tracking-widest text-sun uppercase">Combo sạch da</span>
              <h2 className="font-display mt-3 text-3xl font-semibold md:text-5xl">
                Giảm 25% khi mua trọn bộ chăm da
              </h2>
              <p className="mt-4 max-w-md text-white/80">
                Sữa rửa mặt, tẩy tế bào chết, kem chấm mụn và chống nắng. Tặng kèm túi vải canvas.
              </p>
              <motion.a
                href="#san-pham"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                transition={SPRING_SNAPPY}
                className={`${buttonClass("sun", "px-8 py-3.5")} mt-8`}
              >
                Nhận ưu đãi
              </motion.a>
            </div>
            <div className="flex h-56 items-end justify-center gap-1">
              <motion.div style={shouldReduceMotion ? undefined : { y: leftY }}>
                <Bottle shape="tube" color="#6cc4c4" className="float h-44" />
              </motion.div>
              <motion.div style={shouldReduceMotion ? undefined : { y: centerY }}>
                <Bottle shape="jar" color="#e58fa8" className="float h-40 [animation-delay:-1.5s]" />
              </motion.div>
              <motion.div style={shouldReduceMotion ? undefined : { y: rightY }}>
                <Bottle shape="tube" color="#f4c542" className="float h-48 [animation-delay:-3s]" />
              </motion.div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
