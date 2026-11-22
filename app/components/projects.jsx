"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Link as LinkIcon, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "@/i18n/navigation";
import SectionTitle from "./section-title";

gsap.registerPlugin(ScrollTrigger);

export default function Projects({ mode = "featured" }) {
  const t = useTranslations("Projects");
  const items = t.raw("items");
  const visibleProjects = mode === "archive" ? items.slice(3) : items.slice(0, 3);
  const [active, setActive] = useState(null);
  const sectionRef = useRef(null);
  const boardRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocusedRef = useRef(null);
  const previousOverflowRef = useRef("");

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      if (mode === "archive") {
        gsap.utils.toArray("[data-archive-project]").forEach((card) => {
          const image = card.querySelector("[data-archive-image]");
          const copy = card.querySelector("[data-archive-copy]");

          gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: "top 86%",
              once: true,
            },
          })
            .fromTo(image, { autoAlpha: 0, y: 16, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "power3.out" })
            .fromTo(copy.children, { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.04, ease: "power3.out" }, "<");
        });
        return;
      }

      gsap.utils.toArray("[data-featured-project]").forEach((row, index) => {
        const image = row.querySelector("[data-project-image]");
        const copy = row.querySelector("[data-project-copy]");
        const titleWords = row.querySelectorAll("[data-project-title-word]");
        const description = row.querySelector("[data-project-description]");
        const direction = index % 2 === 0 ? 1 : -1;

        gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 80%",
            once: true,
          },
        })
          .fromTo(image, { autoAlpha: 0, x: direction * 24, scale: 0.98 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.45, ease: "power3.out" })
          .fromTo(copy, { autoAlpha: 0, x: direction * 24 }, { autoAlpha: 1, x: 0, duration: 0.45, ease: "power3.out" }, "<")
          .fromTo(titleWords, { yPercent: 110, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.4, stagger: 0.04, ease: "power3.out" }, "<0.06")
          .fromTo(description, { autoAlpha: 0, x: direction * -22 }, { autoAlpha: 1, x: 0, duration: 0.42, ease: "power3.out" }, "-=0.3");
      });
    }, sectionRef);

    return () => context.revert();
  }, [mode]);

  useLayoutEffect(() => {
    if (!active || !boardRef.current) return undefined;

    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(boardRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25 })
        .fromTo(".project-board__panel", { y: 28, scale: 0.98, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.45 }, "<")
        .fromTo(".project-board__media", { clipPath: "inset(0 0 0 100% round 1rem)" }, { clipPath: "inset(0 0 0 0 round 1rem)", duration: 0.65 }, "-=0.25")
        .fromTo(".project-board__copy > *", { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.38, stagger: 0.05 }, "-=0.45");
    }, boardRef);

    closeRef.current?.focus();
    return () => context.revert();
  }, [active]);

  useEffect(() => {
    if (!active) return undefined;

    previousOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "Tab" && boardRef.current) {
        const focusable = boardRef.current.querySelectorAll("button, a[href]");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflowRef.current;
      window.removeEventListener("keydown", onKeyDown);
      lastFocusedRef.current?.focus?.();
    };
  }, [active]);

  const openProject = (selectedProject, event) => {
    lastFocusedRef.current = event.currentTarget;
    setActive(selectedProject);
  };

  if (!visibleProjects.length) return null;

  return (
    <section
      id="projects"
      ref={sectionRef}
      data-reveal
      className={`section-spacing ${mode === "archive" ? "section-spacing--nav" : ""} scroll-mt-24 px-4 sm:px-8 lg:px-12`}
    >
      <div className="mx-auto max-w-6xl">
        <div data-scroll-fade className="mb-12 flex flex-col gap-5 border-b border-(--border) pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-(--accent)">{mode === "archive" ? t("moreWork") : t("kicker")}</p>
            <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              <SectionTitle title={mode === "archive" ? t("archiveTitle") : t("title")} />
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-(--muted)">{t("subtitle")}</p>
        </div>

        {mode === "archive" ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProjects.map((item) => (
              <motion.article
                key={item.title}
                data-archive-project
                onClick={(event) => openProject(item, event)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    openProject(item, event);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`${item.title}. ${item.desc}`}
                whileHover={{ y: -6 }}
                className="project-archive-card group overflow-hidden rounded-2xl border border-(--border) bg-(--bg-elevated) p-3 shadow-xl shadow-black/10 transition-colors hover:border-(--accent)/50"
              >
                <div data-archive-image className="project-archive-image relative aspect-[16/10] overflow-hidden rounded-xl">
                  <Image src={item.image} alt={item.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-(--bg)/80 text-(--text) backdrop-blur-sm"><ArrowUpRight size={16} /></span>
                </div>
                <div data-archive-copy className="project-archive-copy px-3 pb-3 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--accent)">{t("featuredProject")}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-(--muted)">{item.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                    {item.tags.map((tag) => <span key={tag} className="text-xs text-(--muted)">{tag}</span>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="space-y-16">
            {visibleProjects.map((project, index) => {
              const imageLeft = index % 2 === 0;
              const imageColumn = imageLeft ? "lg:col-start-1" : "lg:col-start-2";
              const copyColumn = imageLeft ? "lg:col-start-2" : "lg:col-start-1";
              const descriptionPosition = imageLeft ? "lg:left-[36%]" : "lg:left-0";

              return (
                <motion.article
                  key={project.title}
                  data-featured-project
                  onClick={(event) => openProject(project, event)}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      openProject(project, event);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${project.title}. ${project.desc}`}
                  whileHover={{ y: -4 }}
                  className="project-featured-card relative grid cursor-pointer items-center gap-5 lg:min-h-[28rem] lg:grid-cols-[0.92fr_1.08fr] lg:gap-0"
                >
                  <div data-project-image className={`project-featured-image relative h-56 overflow-hidden rounded-2xl sm:h-72 lg:row-start-1 lg:h-[26rem] ${imageColumn}`}>
                    <Image src={project.image} alt={project.title} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
                    <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-(--border) bg-(--bg)/75 text-(--text) backdrop-blur-sm">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>

                  <div data-project-copy className={`project-featured-copy relative z-10 lg:row-start-1 lg:self-start lg:pt-8 ${copyColumn}`}>
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-(--accent)">{t("featuredProject")}</p>
                    <h3 className="text-3xl font-bold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl" aria-label={project.title}>
                      {project.title.split(" ").map((word, wordIndex) => (
                        <span key={`${word}-${wordIndex}`} className="mr-[0.24em] inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden="true">
                          <span data-project-title-word className="inline-block">{word}</span>
                        </span>
                      ))}
                    </h3>
                  </div>

                  <div data-project-description className={`project-featured-description relative z-20 -mt-5 ml-4 rounded-2xl border border-(--border) bg-(--bg-elevated)/90 p-5 shadow-2xl shadow-black/15 backdrop-blur-xl sm:ml-8 sm:max-w-xl sm:p-6 lg:absolute lg:bottom-8 lg:ml-0 lg:mt-0 lg:w-[64%] lg:max-w-none lg:p-6 ${descriptionPosition}`}>
                    <p className="text-sm leading-relaxed text-(--text) sm:text-base">{project.desc}</p>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-x-3 gap-y-1" aria-label={t("technologies")}>
                        {project.tags.map((tag) => <span key={tag} className="text-[11px] text-(--muted)">{tag}</span>)}
                      </div>
                      {project.link && (
                        <a
                          href={project.link}
                          target={project.link.startsWith("http") ? "_blank" : undefined}
                          rel={project.link.startsWith("http") ? "noreferrer noopener" : undefined}
                          aria-label={`${t("liveDemo")}: ${project.title}`}
                          onClick={(event) => event.stopPropagation()}
                          className="group/link inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-(--border) text-(--text) transition-colors hover:border-(--accent) hover:text-(--accent)"
                        >
                          <ArrowUpRight size={17} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}

            <div className="border-t border-(--border) pt-6">
              <Link href="/projects" className="group inline-flex items-center gap-3 text-base font-medium text-(--text) transition-colors hover:text-(--accent)">
                {t("moreProjectsTitle")}
                <ArrowRight size={19} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {active && typeof document !== "undefined" && createPortal(
          <motion.div
            ref={boardRef}
            className="fixed inset-0 z-[80] overflow-y-auto bg-black/65 p-4 text-(--text) backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-board-title"
            onMouseDown={(event) => { if (event.target === event.currentTarget) setActive(null); }}
          >
            <div className="project-board__center fixed left-1/2 top-1/2 w-[calc(100vw-2rem)] max-w-4xl max-h-[calc(100dvh-2rem)] -translate-x-1/2 -translate-y-1/2 sm:w-[calc(100vw-3rem)] sm:max-h-[calc(100dvh-3rem)]">
            <div className="project-board__panel relative grid max-h-[calc(100dvh-2rem)] w-full grid-cols-1 gap-4 overflow-y-auto rounded-2xl border border-(--border) bg-(--bg-elevated) p-4 shadow-xl shadow-black/20 sm:max-h-[calc(100dvh-3rem)] sm:gap-5 sm:p-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:p-7">
              <button ref={closeRef} type="button" onClick={() => setActive(null)} aria-label={t("close")} className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-(--border) bg-(--bg-elevated) text-(--text) transition hover:bg-(--accent) hover:text-(--bg)"><X size={18} /></button>
              <div className="project-board__copy flex flex-col justify-center pt-8 sm:px-1">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-(--accent)">{t("selectedWork")}</p>
                <h3 id="project-board-title" className="mt-3 text-2xl font-semibold tracking-[-0.05em] sm:text-3xl">{active.title}</h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-(--muted) sm:text-base">{active.desc}</p>
                <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1">{active.tags.map((tag) => <span key={tag} className="border-b border-(--border) px-1 py-1.5 text-xs text-(--muted)">{tag}</span>)}</div>
                <div className="mt-5 flex flex-wrap gap-3">
                  {active.link && <a href={active.link} target={active.link.startsWith("http") ? "_blank" : undefined} rel={active.link.startsWith("http") ? "noreferrer noopener" : undefined} className="inline-flex items-center gap-2 rounded-full bg-(--accent) px-5 py-3 text-sm font-semibold text-(--bg) transition hover:opacity-85">{t("liveDemo")} <ArrowUpRight size={16} /></a>}
                  {active.github && <a href={active.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 rounded-full border border-(--border) px-5 py-3 text-sm font-semibold text-(--text) transition hover:border-(--accent)"><LinkIcon size={16} /> GitHub</a>}
                </div>
              </div>
              <div className="project-board__media relative h-48 overflow-hidden rounded-xl sm:h-56 lg:h-72">
                <Image src={active.image} alt={active.title} fill sizes="(max-width: 1024px) 100vw, 65vw" className="object-cover" priority />
              </div>
            </div>
            </div>
          </motion.div>,
          document.body,
      )}
    </section>
  );
}
