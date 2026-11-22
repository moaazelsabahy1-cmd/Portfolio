"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MotionSystem() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return undefined;

    const context = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 94%",
              once: true,
            },
          },
        );
      });

      gsap.to("[data-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { scrub: 0.2, start: "top top", end: "max" },
      });

      gsap.utils.toArray("[data-parallax]").forEach((element) => {
        const direction = element.dataset.parallax === "down" ? 1 : -1;
        gsap.fromTo(
          element,
          { yPercent: direction * -10 },
          {
            yPercent: direction * 10,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          },
        );
      });

      gsap.utils.toArray("[data-motion-card]").forEach((element, index) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 20, rotateX: 5 },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 0.45,
            delay: (index % 4) * 0.035,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 94%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray("[data-scroll-fade]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 1, y: 0 },
          {
            autoAlpha: 0,
            y: -20,
            ease: "none",
            scrollTrigger: {
              trigger: element,
              start: "top 34%",
              end: "top 8%",
              scrub: true,
            },
          },
        );
      });
    });

    return () => context.revert();
  }, []);

  return <div aria-hidden="true" className="scroll-progress" data-progress />;
}
