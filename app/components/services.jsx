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

  return (
    <section className="relative px-4 py-24 sm:px-8 lg:px-12">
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

        {/* Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
              {/* Glow hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 50% 0%, color-mix(in oklab, var(--accent) 20%, transparent), transparent 70%)",
                }}
              />

              {/* Icon */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-(--accent)/10">
                <Icon className="h-6 w-6 text-(--accent)" />
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-2 group-hover:text-(--accent) transition">
                {s.title}
              </h3>

              {/* Desc */}
              <p className="text-sm text-(--muted)">
                {s.desc}
              </p>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
