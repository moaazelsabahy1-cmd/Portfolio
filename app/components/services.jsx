"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Activity, Code2, Gauge, Layout, Monitor, Palette, Smartphone, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import SectionTitle from "./section-title";

const serviceIcons = [Code2, Gauge, Palette, Smartphone, Layout, Activity, Zap, Monitor];

export default function ServicesSection() {
  const t = useTranslations("Services");
  const services = t.raw("items");
  const rowsRef = useRef(null);
  const tweensRef = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      tweensRef.current = gsap.utils.toArray("[data-service-row]").map((row, index) => {
        const distance = row.scrollWidth / 3;
        return gsap.fromTo(
          row,
          { x: index === 0 ? 0 : -distance },
          {
            x: index === 0 ? -distance : 0,
            duration: index === 0 ? 24 : 28,
            ease: "none",
            repeat: -1,
          },
        );
      });
    }, rowsRef);

    return () => {
      tweensRef.current.forEach((tween) => tween.kill());
      context.revert();
    };
  }, [services.length]);

  const pauseRows = () => tweensRef.current.forEach((tween) => tween.pause());
  const resumeRows = () => tweensRef.current.forEach((tween) => tween.resume());
  const movingRows = [services, [...services].reverse()];

  return (
    <section data-reveal className="relative section-spacing overflow-hidden px-4 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />

      <div className="relative mx-auto max-w-6xl">
        <div data-scroll-fade className="mb-14 text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            <SectionTitle title={t("title")} />
          </h2>
          <p className="mt-4 text-(--muted)">{t("subtitle")}</p>
        </div>

        <div ref={rowsRef} onMouseEnter={pauseRows} onMouseLeave={resumeRows} className="space-y-5">
          {movingRows.map((row, rowIndex) => (
            <div key={rowIndex} className="overflow-hidden py-2">
              <div data-service-row className="flex w-max gap-5 will-change-transform">
                {[...row, ...row, ...row].map((service, index) => {
                  const serviceIndex = services.findIndex((item) => item.title === service.title);
                  const Icon = serviceIcons[serviceIndex % serviceIcons.length];

                  return (
                    <button
                      key={`${service.title}-${rowIndex}-${index}`}
                      type="button"
                      onClick={() => setActiveIndex(serviceIndex)}
                      className={`group relative flex min-h-44 w-64 shrink-0 flex-col rounded-3xl border p-6 text-start transition-all duration-300 hover:-translate-y-2 hover:border-(--accent)/70 hover:shadow-[0_0_32px_color-mix(in_srgb,var(--accent)_18%,transparent)] ${
                        serviceIndex === activeIndex
                          ? "border-(--accent)/60 bg-(--accent)/10"
                          : "border-(--border) bg-(--bg-elevated)/90"
                      }`}
                    >
                      <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-(--accent)/10 text-(--accent) transition-transform duration-300 group-hover:rotate-6">
                        <Icon size={21} />
                      </span>
                      <span className="text-lg font-semibold">{service.title}</span>
                      <span className="mt-2 line-clamp-2 text-sm leading-relaxed text-(--muted)">{service.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-(--border) bg-(--bg-elevated) p-6 text-center shadow-xl shadow-black/10 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-(--accent)">{activeService.title}</p>
          <p className="mt-4 text-base leading-relaxed text-(--muted)">{activeService.desc}</p>
        </div>
      </div>
    </section>
  );
}
