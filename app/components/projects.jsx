"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";
import SectionTitle from "./section-title";

const accents = [
  "from-cyan-500/30 to-transparent",
  "from-violet-500/30 to-transparent",
  "from-emerald-500/25 to-transparent",
];

export default function Projects() {
  const t = useTranslations("Projects");
  const items = t.raw("items");

  const [active, setActive] = useState(null);

  return (
    <section id="projects" className="section-spacing scroll-mt-24 px-4 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-6xl"
      >
        <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          <SectionTitle title={t("title")} />
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-center text-(--muted)">
          {t("subtitle")}
        </p>

        {/* GRID */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p, i) => (
            <motion.article
              key={p.title}
              onClick={() => setActive(p)}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                delay: i * 0.1,
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6, scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-(--border) bg-(--bg-elevated) p-6 shadow-xl shadow-black/10"
            >
              {/* Hover Gradient */}
              <div
                className={`pointer-events-none absolute inset-0 bg-linear-to-br ${
                  accents[i % accents.length]
                } opacity-0 transition-opacity group-hover:opacity-100`}
              />

              <div className="relative">
                <Image
                  src={p.image}
                  alt={p.title}
                  width={720}
                  height={420}
                  className="mb-4 h-44 w-full rounded-xl object-cover"
                />

                <h3 className="text-lg font-semibold">{p.title}</h3>

                <p className="mt-2 text-sm leading-relaxed text-(--muted)">
                  {p.desc}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-(--bg)/80 px-2 py-1 text-xs text-(--muted)"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Link
                  href={p.link || "#"}
                  target={p.link ? "_blank" : undefined}
                  rel={p.link ? "noreferrer noopener" : undefined}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-6 inline-flex items-center rounded-full border border-(--border) bg-(--bg) px-4 py-2 text-sm font-medium text-(--accent) hover:bg-(--bg-elevated)"
                >
                  {t("detailCta")}
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>

      {/* 🔥 MODAL */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 40 }}
              transition={{ duration: 0.3 }}
              className="relative mx-4 w-full max-w-xl rounded-2xl bg-(--bg-elevated) p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActive(null)}
                className="absolute right-4 top-4 text-xl text-(--muted) hover:text-white"
              >
                ✕
              </button>

              <Image
                src={active.image}
                alt={active.title}
                width={800}
                height={500}
                className="mb-4 rounded-xl"
              />

              <h3 className="text-2xl font-bold">{active.title}</h3>

              <p className="mt-2 text-(--muted)">{active.desc}</p>

              <div className="mt-4 flex flex-wrap gap-2">
                {active.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-(--bg)/80 px-2 py-1 text-xs text-(--muted)"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {active.link ? (
                <Link
                  href={active.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 inline-flex items-center rounded-full border border-(--border) bg-(--bg) px-4 py-2 text-sm font-medium text-(--accent) hover:bg-(--bg)"
                >
                  {t("detailCta")}
                </Link>
              ) : null}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}