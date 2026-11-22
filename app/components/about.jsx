"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { useLayoutEffect, useRef } from "react";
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
  const marquee = [...skills, ...skills, ...skills];
  const skillsRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const rows = gsap.utils.toArray("[data-skill-row]");
      rows.forEach((row, index) => {
        const distance = row.scrollWidth / 3;
        gsap.fromTo(
          row,
          { x: index === 0 ? 0 : -distance },
          {
            x: index === 0 ? -distance : 0,
            duration: index === 0 ? 22 : 26,
            ease: "none",
            repeat: -1,
          },
        );
      });
    }, skillsRef);

    return () => context.revert();
  }, []);

  return (
    <section
      id="about"
      data-reveal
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

        <motion.div variants={item} className="mt-14" data-parallax="up">
          <div className="mb-8 rounded-3xl border border-(--border) bg-(--bg-elevated) p-7 shadow-xl shadow-black/10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-(--accent)">{t("approachTitle")}</p>
            <p className="max-w-3xl text-lg leading-relaxed text-(--text)">{t("approachBody")}</p>
          </div>
          <div ref={skillsRef} className="overflow-hidden rounded-3xl border border-(--border) bg-(--bg-elevated) py-7 shadow-xl shadow-black/10">
            <h3 className="px-6 text-xl font-semibold">{t("skillsTitle")}</h3>
            <div className="mt-6 space-y-3">
              {[marquee, [...marquee].reverse()].map((row, rowIndex) => (
                <div key={rowIndex} className="overflow-hidden">
                  <div data-skill-row className="flex w-max gap-3 px-3 will-change-transform">
                    {row.map((skill, idx) => (
                      <span key={`${skill}-${rowIndex}-${idx}`} className="rounded-full border border-(--border) bg-(--bg) px-4 py-2 text-sm text-(--muted)">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
