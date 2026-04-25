"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useTranslations } from "next-intl";

const floatTransition = {
  duration: 5,
  repeat: Infinity,
  ease: "easeInOut",
};

const stagger = {
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const t = useTranslations("Hero");
  const words = t.raw("typingWords");

  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  // 3D Tilt
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 120,
    damping: 20,
  });

  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 120,
    damping: 20,
  });

  function handleMouseMove(e) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px);
    my.set(py);
  }

  function handleMouseLeave() {
    mx.set(0);
    my.set(0);
  }

  // 🔥 Typing Effect
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[index];
    let speed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      setText((prev) =>
        isDeleting
          ? currentWord.substring(0, prev.length - 1)
          : currentWord.substring(0, prev.length + 1)
      );

      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      }
    }, speed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, index]);

  const stats = [
    { label: t("stat1Label"), value: "1+" },
    { label: t("stat2Label"), value: "3+" },
    { label: t("stat3Label"), value: "100%" },
  ];

  return (
    <section className="relative isolate overflow-hidden px-4 pb-24 pt-28 sm:px-8 lg:px-12 lg:pb-32 lg:pt-32">
      {/* Background Grid */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

      {/* Glow Effect */}
      <motion.div
        className="pointer-events-none absolute -top-40 inset-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklab, var(--hero-glow) 45%, transparent) 0%, transparent 65%)",
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.65, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        {/* LEFT */}
        <motion.div
          className="max-w-xl text-center lg:text-start"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.p
            variants={fadeUp}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-(--border) bg-(--bg-elevated)/60 px-4 py-1.5 text-sm text-(--muted) backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--accent) opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-(--accent)" />
            </span>
            {t("badge")}
          </motion.p>

          {/* 🔥 TITLE WITH TYPING */}
          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {t("titleBefore")}{" "}
            <span className="text-(--accent)">
              {text}
              <span className="animate-pulse">|</span>
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={fadeUp} className="mt-6 text-lg text-(--muted)">
            {t("subtitle")}
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex items-center justify-center gap-6 lg:justify-start"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-(--muted)">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="group relative max-w-md rounded-3xl border border-(--border) bg-(--bg-elevated) p-4 transition-all duration-300 sm:p-6"
          style={{ rotateX, rotateY, transformPerspective: 800 }}
        >
          <Image
            src="/images/mm.png"
            alt="Portrait"
            width={420}
            height={420}
            className="rounded-2xl"
          />

          <motion.div
            className="pointer-events-none absolute -inset-1 rounded-3xl border border-(--accent)/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            animate={{ opacity: [0.2, 0.5, 0.2] }}
            transition={floatTransition}
          />
        </motion.div>
      </div>
    </section>
  );
}
