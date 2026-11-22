"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const t = useTranslations("Footer");
  const year = new Date().getFullYear();
  const footerRef = useRef(null);

  const social = [
    { key: "github", href: "https://github.com/moaazelsabahy1-cmd" },
    { key: "whatsapp", href: "https://wa.me/201273297532" },
    { key: "linkedin", href: "https://www.linkedin.com/in/moaaz-elsabahy-240340340" },
  ];

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 90%",
          once: true,
        },
      })
        .fromTo("[data-footer-rule]", { scaleX: 0, transformOrigin: "left center" }, { scaleX: 1, duration: 0.8, ease: "power3.out" })
        .fromTo("[data-footer-brand]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" }, "-=0.45")
        .fromTo("[data-footer-social]", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "power2.out" }, "-=0.3")
        .fromTo("[data-footer-meta]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35 }, "-=0.15");
    }, footerRef);

    return () => context.revert();
  }, []);

  return (
    <footer ref={footerRef} className="relative overflow-hidden border-t border-(--border) px-4 py-12 sm:px-8 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-80 w-80 rounded-full blur-3xl opacity-10" style={{ background: "var(--hero-glow)" }} />
      <div className="mx-auto max-w-6xl">
        <div data-footer-rule className="mb-8 h-px bg-linear-to-r from-(--accent) via-(--border) to-transparent" />
        <div className="grid gap-8 sm:grid-cols-[1fr_auto] sm:items-end">
          <div data-footer-brand className="max-w-lg">
            <p className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
              <span className="bg-linear-to-r from-(--accent) to-(--accent-2) bg-clip-text text-transparent">{t("footerName")}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-(--muted)">{t("footerDescription")}</p>
          </div>

          <nav aria-label="Social links" className="flex flex-wrap gap-x-6 gap-y-3 sm:justify-end">
            {social.map((item) => (
              <motion.a
                key={item.key}
                data-footer-social
                href={item.href}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-(--muted) transition-colors hover:text-(--accent)"
                whileHover={{ y: -2 }}
                target="_blank"
                rel="noreferrer noopener"
              >
                {t(item.key)}
                <ArrowUpRight size={13} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.a>
            ))}
          </nav>
        </div>

        <div data-footer-meta className="mt-9 flex flex-col gap-2 border-t border-(--border) pt-5 text-xs text-(--muted) sm:flex-row sm:items-center sm:justify-between">
          <p>{t("rights", { year })}</p>
          <p>{t("designedBy", { year })}</p>
        </div>
      </div>
    </footer>
  );
}
