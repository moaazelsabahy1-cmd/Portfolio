"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import SectionTitle from "./section-title";

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function About() {
  const t = useTranslations("About");
  const skills = t.raw("skills");
  const marquee = [...skills, ...skills];

  return (
    <section
      id="about"
      className="relative section-spacing scroll-mt-24 px-4 sm:px-8 lg:px-12"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-(--border) to-transparent" />

      <motion.div
        className="mx-auto max-w-6xl"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        <motion.h2
          variants={item}
          className="text-center text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          <SectionTitle title={t("title")} />
        </motion.h2>
        <motion.p
          variants={item}
          className="mx-auto mt-4 max-w-2xl text-center text-(--muted)"
        >
          {t("intro")}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-14 rounded-3xl border border-(--border) bg-(--bg-elevated) p-6 shadow-xl shadow-black/10"
        >
          <h3 className="mb-6 text-center text-xl font-semibold">{t("skillsTitle")}</h3>

          <div className="overflow-hidden">
            <motion.div
              className="flex w-max gap-3"
              animate={{ x: ["0%", "-50%", "0%"] }}
              transition={{ duration: 16, ease: "linear", repeat: Infinity }}
            >
              {marquee.map((skill, idx) => (
                <span
                  key={`${skill}-${idx}`}
                  className="rounded-full border border-(--border) bg-(--bg) px-4 py-2 text-sm text-(--muted)"
                >
                  {skill}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
