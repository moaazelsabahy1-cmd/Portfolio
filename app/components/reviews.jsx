"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import SectionTitle from "./section-title";

const container = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.14 } },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Reviews() {
  const t = useTranslations("Reviews");
  const items = t.raw("items");
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleCount = 4;

  const prev = () =>
    setActiveIndex((x) => (x - 1 + items.length) % items.length);
  const next = () => setActiveIndex((x) => (x + 1) % items.length);

  const carouselItems = Array.from({ length: visibleCount })
    .map((_, idx) => {
      const item = items[(activeIndex + idx) % items.length];
      return { ...item, idx };
    })
    .reverse();

  return (
    <section id="reviews" className="section-spacing scroll-mt-24 px-4 sm:px-8 lg:px-12">
      <motion.div
        className="mx-auto max-w-6xl"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.h2
          variants={card}
          className="text-center text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          <SectionTitle title={t("title")} />
        </motion.h2>

        <motion.p
          variants={card}
          className="mx-auto mt-4 max-w-2xl text-center text-(--muted)"
        >
          {t("subtitle")}
        </motion.p>

        <div className="relative mt-14">
          <button
            onClick={prev}
            className="absolute -left-8 top-1/2 z-20 -translate-y-1/2 rounded-full border border-(--border) bg-(--bg) p-3 text-cyan-400 text-2xl font-bold shadow-lg hover:bg-(--bg-elevated)"
            aria-label="Previous reviews"
          >
            ‹
          </button>

          <div className="overflow-hidden">
            <motion.div
              className="flex gap-6 transition-all duration-300"
              animate={{ x: 0 }}
              key={activeIndex}
            >
              {carouselItems.map((review) => (
                <motion.article
                  key={`${review.name}-${review.idx}`}
                  variants={card}
                  initial="hidden"
                  animate="visible"
                  whileHover={{ y: -8 }}
                  className="min-w-60 flex-1 rounded-2xl border border-(--border) bg-(--bg-elevated) p-6 shadow-xl shadow-black/10"
                >
                  <div className="mb-3 text-amber-500">★★★★★</div>
                  <p className="text-sm leading-relaxed text-(--muted)">
                    “{review.text}”
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-full border border-(--border)">
                      <Image
                        src={review.image || "/images/m.jpg"}
                        alt={`${review.name} photo`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{review.name}</p>
                      <p className="text-xs text-(--muted)">{review.role}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>

          <button
            onClick={next}
            className="absolute -right-8 top-1/2 z-20 -translate-y-1/2 rounded-full border border-(--border) bg-(--bg) p-3 text-cyan-400 text-2xl font-bold shadow-lg hover:bg-(--bg-elevated)"
            aria-label="Next reviews"
          >
            ›
          </button>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-(--muted)">
          {items.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 w-2 rounded-full ${
                idx === activeIndex ? "bg-(--accent)" : "bg-(--border)"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
