"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, Check, Download, Link } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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

function HeroActionItems({ t, cvDownloadAnimating, setCvDownloadAnimating }) {
  return (
    <>
      <motion.a
        href="#projects"
        className="hero-blob-button"
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="hero-blob-button__content">
          {t("ctaSecondary")}
          <ArrowDown size={16} />
        </span>
        <span className="hero-blob-button__inner" aria-hidden="true">
          <span className="hero-blob-button__blobs">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index} className="hero-blob-button__blob" />
            ))}
          </span>
        </span>
      </motion.a>
      <a href="#contact" className="hero-blob-button">
        <span className="hero-blob-button__content">{t("ctaPrimary")}</span>
        <span className="hero-blob-button__inner" aria-hidden="true">
          <span className="hero-blob-button__blobs">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index} className="hero-blob-button__blob" />
            ))}
          </span>
        </span>
      </a>
      <a
        href="/moaaz-cv.pdf"
        download="Moaaz-Elsabahy-CV.pdf"
        onClick={() => {
          setCvDownloadAnimating(true);
          window.setTimeout(() => setCvDownloadAnimating(false), 2400);
        }}
        className={`cv-download-button ${cvDownloadAnimating ? "is-animating" : ""}`}
        aria-busy={cvDownloadAnimating}
      >
        <span className="cv-download-particles" aria-hidden="true">
          {Array.from({ length: 24 }, (_, index) => {
            const angle = (index / 24) * Math.PI * 2;
            return (
              <i
                key={index}
                className="cv-download-particle"
                style={{
                  "--particle-x": `${Math.round(Math.cos(angle) * 68)}px`,
                  "--particle-y": `${Math.round(Math.sin(angle) * 68)}px`,
                  "--particle-delay": `${index * 25}ms`,
                }}
              />
            );
          })}
        </span>
        <Download className="cv-download-icon" size={17} aria-hidden="true" />
        <span className="cv-download-label">{t("ctaDownload")}</span>
        <Check className="cv-download-check" size={21} aria-hidden="true" />
      </a>
    </>
  );
}

export default function Hero() {
  const t = useTranslations("Hero");
  const typingWords = t.raw("typingWords");
  const typingWordsKey = typingWords.join("\0");
  const [typedWord, setTypedWord] = useState(() => typingWords[0]?.slice(0, 1) ?? "");
  const [cvDownloadAnimating, setCvDownloadAnimating] = useState(false);
  const ref = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  useEffect(() => {
    const words = typingWordsKey.split("\0");
    if (!words.length || !words[0]) return undefined;

    let wordIndex = 0;
    let characterIndex = 1;
    let deleting = false;
    let timer;

    const tick = () => {
      const word = words[wordIndex];

      if (!deleting) {
        characterIndex += 1;
        setTypedWord(word.slice(0, characterIndex));

        if (characterIndex >= word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1400);
          return;
        }

        timer = window.setTimeout(tick, 85);
        return;
      }

      characterIndex -= 1;
      setTypedWord(word.slice(0, characterIndex));

      if (characterIndex <= 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        timer = window.setTimeout(tick, 320);
        return;
      }

      timer = window.setTimeout(tick, 45);
    };

    timer = window.setTimeout(tick, 120);
    return () => window.clearTimeout(timer);
  }, [typingWordsKey]);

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

  const stats = [
    { label: t("stat1Label"), value: "2+" },
    { label: t("stat2Label"), value: "8+" },
    { label: t("stat3Label"), value: "100%" },
  ];

  const socials = [
    {
      href: "https://github.com/moaazelsabahy1-cmd",
      label: "GitHub",
      external: true,
    },
    {
      href: "https://www.linkedin.com/in/moaaz-elsabahy-240340340",
      label: "LinkedIn",
      icon: Link,
      external: true,
    },
    {
      href: "mailto:moaazelsabahy1@gmail.com",
      label: "Gmail",
      external: false,
    },
  ];

  return (
    <section data-cinematic-hero data-reveal className="hero-section relative isolate flex min-h-screen items-center overflow-hidden px-4 pb-24 pt-28 sm:px-8 lg:px-12 lg:pb-32 lg:pt-32">
      {/* Background Grid */}
      <div data-cinematic-hero-background className="bg-grid pointer-events-none absolute inset-0 opacity-40" />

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

      <svg className="hero-blob-filter" aria-hidden="true" focusable="false">
        <defs>
          <filter id="hero-blob-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -8"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      <div className="hero-mobile-layout relative z-10 mx-auto w-full max-w-md lg:hidden">
        <motion.div data-cinematic-hero-copy>
          <h1 data-cinematic-hero-heading className="hero-mobile-title">
            <span className="hero-mobile-title-intro">{t("titleBefore")}</span>
            <span className="hero-mobile-title-word">
              {typedWord}<span className="hero-mobile-caret" aria-hidden="true" />
            </span>
          </h1>
          <p className="hero-mobile-title-tail">{t("titleAfter")}</p>
        </motion.div>

        <div className="hero-mobile-stage">
          <div className="hero-mobile-caption">
            <span>FRONTEND DEVELOPER</span>
            <p>{t("subtitle")}</p>
            <div className="hero-mobile-socials" data-cinematic-hero-socials>
              <div className="hero-mobile-social-links">
                {socials.map(({ href, label, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noreferrer noopener" : undefined}
                  className={`Btn Btn--${label.toLowerCase()}`}
                >
                  <span className="svgContainer">
                    {label === "GitHub" ? (
                      <svg fill="white" viewBox="0 0 496 512" height="1.25em" aria-hidden="true">
                        <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
                      </svg>
                    ) : label === "LinkedIn" ? (
                      <svg viewBox="0 0 448 512" height="1.25em" fill="white" aria-hidden="true">
                        <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" height="1.25em" fill="white" aria-hidden="true">
                        <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11A2.5 2.5 0 0 1 19.5 20h-15A2.5 2.5 0 0 1 2 17.5v-11Zm2.2-.5L12 11.5 19.8 6H4.2Zm15.8 2.1-7.4 5.2a1 1 0 0 1-1.2 0L4 8.1v9.4c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V8.1Z" />
                      </svg>
                    )}
                  </span>
                  <span className="BG" />
                </a>
                ))}
              </div>
              <span className="hero-mobile-social-divider" aria-hidden="true" />
              <span className="hero-mobile-connect">CONNECT</span>
            </div>
          </div>
          <figure className="hero-mobile-portrait" data-cinematic-hero-media>
            <Image
              src="/images/hero-profile.jpg"
              alt={t("imageAlt")}
              fill
              priority
              sizes="(max-width: 640px) 58vw, 320px"
              className="object-cover"
            />
          </figure>
        </div>

        <div className="hero-mobile-stats" aria-label="Portfolio statistics">
          {stats.map((stat, index) => (
            <div key={stat.label}>
              <span className="hero-mobile-stat-index">0{index + 1}</span>
              <strong>{stat.value}</strong>
              <small>{stat.label}</small>
            </div>
          ))}
        </div>

        <motion.div data-cinematic-hero-actions className="hero-actions hero-mobile-actions">
          <HeroActionItems
            t={t}
            cvDownloadAnimating={cvDownloadAnimating}
            setCvDownloadAnimating={setCvDownloadAnimating}
          />
        </motion.div>

      </div>

      <div className="hero-content relative mx-auto hidden max-w-6xl flex-col items-center gap-14 lg:flex lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        {/* LEFT */}
        <motion.div
          data-cinematic-hero-copy
          className="hero-copy max-w-xl text-center lg:text-start"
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

          {/* TITLE */}
          <motion.h1
            variants={fadeUp}
            data-cinematic-hero-heading
            className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            {t("titleBefore")}{" "}
            <span className="sr-only">{t("titleHighlight")}</span>
            <span aria-hidden="true" className="inline-flex min-w-[17ch] items-baseline text-(--accent)">
              {typedWord}<span className="ml-1 inline-block h-[0.9em] w-px animate-pulse bg-(--accent)" />
            </span>{" "}
            {t("titleAfter")}
          </motion.h1>

          {/* Subtitle */}
          <motion.p variants={fadeUp} className="mt-4 text-lg text-(--muted) sm:mt-6">
            {t("subtitle")}
          </motion.p>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            className="mt-6 flex items-center justify-center gap-6 sm:mt-10 lg:justify-start"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-(--muted)">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp}
            data-cinematic-hero-actions
            className="hero-actions mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8 lg:justify-start lg:pt-6"
          >
            <HeroActionItems
              t={t}
              cvDownloadAnimating={cvDownloadAnimating}
              setCvDownloadAnimating={setCvDownloadAnimating}
            />
          </motion.div>

          <motion.div
            variants={fadeUp}
            data-cinematic-hero-socials
            className="mt-7 flex flex-col items-center gap-4 sm:mt-12 lg:mt-10 lg:flex-row lg:items-center lg:gap-3"
          >
            <div className="flex items-center justify-center gap-4 lg:justify-start">
              {socials.map(({ href, label, icon: Icon, external }) =>
                label === "GitHub" ? (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer noopener" : undefined}
                    aria-label={label}
                    className="Btn Btn--github"
                  >
                    <span className="svgContainer">
                      <svg fill="white" viewBox="0 0 496 512" height="1.6em">
                        <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z" />
                      </svg>
                    </span>
                    <span className="BG" />
                  </a>
                ) : label === "LinkedIn" ? (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer noopener" : undefined}
                    aria-label={label}
                    className="Btn Btn--linkedin"
                  >
                    <span className="svgContainer">
                      <svg
                        viewBox="0 0 448 512"
                        height="1.6em"
                        xmlns="http://www.w3.org/2000/svg"
                        className="svgIcon"
                        fill="white"
                      >
                        <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                      </svg>
                    </span>
                    <span className="BG" />
                  </a>
                ) : label === "Gmail" ? (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer noopener" : undefined}
                    aria-label={label}
                    className="Btn Btn--gmail"
                  >
                    <span className="svgContainer">
                      <svg
                        viewBox="0 0 24 24"
                        height="1.6em"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="white"
                      >
                        <path d="M2 6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5v11A2.5 2.5 0 0 1 19.5 20h-15A2.5 2.5 0 0 1 2 17.5v-11Zm2.2-.5L12 11.5 19.8 6H4.2Zm15.8 2.1-7.4 5.2a1 1 0 0 1-1.2 0L4 8.1v9.4c0 .3.2.5.5.5h15c.3 0 .5-.2.5-.5V8.1Z" />
                      </svg>
                    </span>
                    <span className="BG" />
                  </a>
                ) : (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer noopener" : undefined}
                    aria-label={label}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-(--border) bg-(--bg-elevated)/60 text-(--muted) transition-all duration-300 hover:-translate-y-0.5 hover:text-(--text)"
                  >
                    <Icon size={19} />
                  </a>
                )
              )}
            </div>
            <span className="h-12 w-px bg-(--border) lg:h-px lg:w-14" />
            <span className="text-xs tracking-[0.28em] text-(--muted)">CONNECT</span>
          </motion.div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          ref={ref}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          data-cinematic-hero-media
          className="hero-media group relative max-w-md rounded-3xl border border-(--border) bg-(--bg-elevated) p-4 transition-all duration-300 sm:p-6"
          style={{ rotateX, rotateY, transformPerspective: 800 }}
        >
          <Image
            src="/images/hero-profile.jpg"
            alt={t("imageAlt")}
            width={420}
            height={560}
            priority
            sizes="(max-width: 1024px) 80vw, 420px"
            className="aspect-[3/4] rounded-2xl object-cover"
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
