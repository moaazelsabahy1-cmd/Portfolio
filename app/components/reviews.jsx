"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useTranslations } from "next-intl";
import SectionTitle from "./section-title";

export default function Reviews() {
  const t = useTranslations("Reviews");
  const items = t.raw("items");
  const trackRef = useRef(null);
  const tweenRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeReview = items[activeIndex];

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    const context = gsap.context(() => {
      const distance = track.scrollWidth / 2;
      tweenRef.current = gsap.to(track, {
        x: -distance,
        duration: 24,
        ease: "none",
        repeat: -1,
      });
    }, trackRef);

    return () => {
      tweenRef.current?.kill();
      context.revert();
    };
  }, [items.length]);

  const selectReview = (index) => {
    setActiveIndex(index % items.length);
    tweenRef.current?.pause();
  };

  const movingItems = [...items, ...items];

  return (
    <section id="reviews" data-reveal className="section-spacing scroll-mt-24 overflow-hidden px-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          data-scroll-fade
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65 }}
        >
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            <SectionTitle title={t("title")} />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-(--muted)">{t("subtitle")}</p>
        </motion.div>

        <div className="relative mt-14">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-linear-to-r from-(--bg) to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-linear-to-l from-(--bg) to-transparent" />
          <div
            className="overflow-hidden py-5"
            onMouseEnter={() => tweenRef.current?.pause()}
            onMouseLeave={() => tweenRef.current?.resume()}
          >
            <div ref={trackRef} className="flex w-max gap-5 will-change-transform">
              {movingItems.map((review, index) => (
                <button
                  key={`${review.name}-${index}`}
                  type="button"
                  onClick={() => selectReview(index)}
                  aria-label={`${review.name} review`}
                  className={`group relative flex h-44 w-44 shrink-0 flex-col items-center justify-center rounded-full border p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:border-(--accent) hover:shadow-[0_0_36px_color-mix(in_srgb,var(--accent)_22%,transparent)] sm:h-52 sm:w-52 ${
                    index % items.length === activeIndex
                      ? "border-(--accent)/70 bg-(--accent)/10"
                      : "border-(--border) bg-(--bg-elevated)"
                  }`}
                >
                  <div className="relative mb-2 h-11 w-11 overflow-hidden rounded-full border border-(--border)">
                    <Image src={review.image || "/images/m.jpg"} alt="" fill sizes="44px" className="object-cover" />
                  </div>
                  <span className="max-w-full truncate text-sm font-semibold">{review.name}</span>
                  <span className="mt-1 text-[11px] text-(--muted)">{review.role}</span>
                  <span className="mt-2 text-xs tracking-[0.18em] text-amber-500">★★★★★</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-(--border) bg-(--bg-elevated) p-6 text-center shadow-xl shadow-black/10 sm:p-8">
          <div className="mb-4 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-(--accent)">
            <span>{activeReview.name}</span>
            <span className="h-px w-8 bg-(--border)" />
            <span className="text-(--muted)">{activeReview.role}</span>
          </div>
          <p className="text-base leading-relaxed text-(--muted)">“{activeReview.text}”</p>
        </div>
      </div>
    </section>
  );
}
