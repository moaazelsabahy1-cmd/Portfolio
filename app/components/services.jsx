"use client";

import {
  Code2,
  Gauge,
  Palette,
  Smartphone,
  Layout,
  Activity,
  Zap,
  Monitor,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
import SectionTitle from "./section-title";

const serviceIcons = [
  Code2,
  Gauge,
  Palette,
  Smartphone,
  Layout,
  Activity,
  Zap,
  Monitor,
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function ServicesSection() {
  const t = useTranslations("Services");
  const services = t.raw("items");
  const [activeIndex, setActiveIndex] = useState(0);
  const visibleCount = 2;

  const prev = () =>
    setActiveIndex((x) => (x - 1 + services.length) % services.length);
  const next = () => setActiveIndex((x) => (x + 1) % services.length);

  const mobileItems = Array.from({ length: visibleCount }).map((_, idx) => {
    const item = services[(activeIndex + idx) % services.length];
    const icon = serviceIcons[(activeIndex + idx) % serviceIcons.length];
    return { ...item, icon, idx };
  });

  return (
    <section className="relative section-spacing px-4 sm:px-8 lg:px-12">
      {/* Glow Background */}
      <div className="pointer-events-none absolute inset-0 opacity-40 bg-grid" />

      <div className="relative mx-auto max-w-6xl">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
            <SectionTitle title={t("title")} />
          </h2>
          <p className="mt-4 text-(--muted)">
            {t("subtitle")}
          </p>
        </div>

        {/* Mobile carousel */}
        <div className="lg:hidden">
          <div className="relative">
            <button
              onClick={prev}
              className="absolute -left-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-(--border) bg-(--bg) p-2 text-(--accent) shadow-lg"
              aria-label="Previous services"
            >
              ‹
            </button>

            <div className="overflow-hidden">
              <motion.div
                className="flex gap-4"
                key={activeIndex}
                initial={{ opacity: 0.4, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.25 }}
              >
                {mobileItems.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <motion.article
                      key={`${s.title}-${s.idx}`}
                      custom={i}
                      initial="hidden"
                      animate="visible"
                      variants={fadeUp}
                      className="group relative min-h-52 flex-1 rounded-2xl border border-(--border) bg-(--bg-elevated)/60 p-5 backdrop-blur-md"
                    >
                      <div
                        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100"
                        style={{
                          background:
                            "radial-gradient(circle at 50% 0%, color-mix(in oklab, var(--accent) 20%, transparent), transparent 70%)",
                        }}
                      />
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-(--accent)/10">
                        <Icon className="h-5 w-5 text-(--accent)" />
                      </div>
                      <h3 className="mb-2 text-base font-semibold">{s.title}</h3>
                      <p className="text-xs text-(--muted)">{s.desc}</p>
                    </motion.article>
                  );
                })}
              </motion.div>
            </div>

            <button
              onClick={next}
              className="absolute -right-4 top-1/2 z-20 -translate-y-1/2 rounded-full border border-(--border) bg-(--bg) p-2 text-(--accent) shadow-lg"
              aria-label="Next services"
            >
              ›
            </button>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2">
            {services.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 w-2 rounded-full ${
                  idx === activeIndex ? "bg-(--accent)" : "bg-(--border)"
                }`}
                aria-label={`Go to service ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop grid */}
        <div className="hidden gap-6 lg:grid lg:grid-cols-4">
          {services.slice(0, serviceIcons.length).map((s, i) => {
            const Icon = serviceIcons[i];
            return (
              <motion.div
                key={s.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="group relative rounded-2xl border border-(--border) bg-(--bg-elevated)/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-(--accent)/40"
              >
                <div
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, color-mix(in oklab, var(--accent) 20%, transparent), transparent 70%)",
                  }}
                />
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-(--accent)/10">
                  <Icon className="h-6 w-6 text-(--accent)" />
                </div>
                <h3 className="mb-2 text-lg font-semibold group-hover:text-(--accent) transition">
                  {s.title}
                </h3>
                <p className="text-sm text-(--muted)">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
