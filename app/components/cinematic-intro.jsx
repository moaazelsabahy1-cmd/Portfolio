"use client";

import gsap from "gsap";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export default function CinematicIntro() {
  const overlayRef = useRef(null);
  const enteredRef = useRef(false);
  const cleanupInputRef = useRef(() => {});
  const [visible, setVisible] = useState(true);
  const name = "Moaaz Elsabahy";
  const letters = Array.from(name);

  const revealHero = () => {
    const hero = document.querySelector("[data-cinematic-hero]");
    if (!hero) return;

    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo("[data-cinematic-hero-background]", { autoAlpha: 0, scale: 1.04 }, { autoAlpha: 1, scale: 1, duration: 1.1 }, 0)
        .fromTo("[data-cinematic-hero-heading]", { autoAlpha: 0, y: 38, clipPath: "inset(0 0 100% 0)" }, { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.75 }, 0.12)
        .fromTo("[data-cinematic-hero-copy]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.65 }, 0.38)
        .fromTo("[data-cinematic-hero-media]", { autoAlpha: 0, x: 42, clipPath: "inset(0 0 0 100% round 1.5rem)" }, { autoAlpha: 1, x: 0, clipPath: "inset(0 0 0 0% round 1.5rem)", duration: 0.9 }, 0.2)
        .fromTo("[data-cinematic-hero-actions]", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.62)
        .fromTo("[data-cinematic-hero-socials]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.78);
    }, hero);

    return context;
  };

  useLayoutEffect(() => {
    if (!visible || !overlayRef.current) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => {
        gsap.set(overlayRef.current, { display: "none" });
        setVisible(false);
        revealHero();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(".cinematic-intro__letter", { autoAlpha: 0, y: 26, filter: "blur(12px)" }, { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 0.75, stagger: 0.045 }, 0.25)
        .fromTo(".cinematic-intro__title", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.55 }, 0.85)
        .fromTo(".cinematic-intro__line", { scaleX: 0, transformOrigin: "center" }, { scaleX: 1, duration: 0.8, ease: "power2.inOut" }, 1.05);
    }, overlayRef);
    return () => context.revert();
  }, [visible]);

  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      const frame = window.requestAnimationFrame(() => {
        gsap.set(overlayRef.current, { display: "none" });
        setVisible(false);
        revealHero();
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const enter = () => {
      if (enteredRef.current) return;
      enteredRef.current = true;
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      const context = gsap.context(() => {
        gsap.timeline({ defaults: { ease: "power4.inOut" }, onComplete: () => {
          document.documentElement.scrollTop = 0;
          document.body.scrollTop = 0;
          cleanupInputRef.current();
          setVisible(false);
          revealHero();
          context.revert();
        } })
          .to(".cinematic-intro__content", { autoAlpha: 0, y: -24, duration: 0.35 })
          .to(overlayRef.current, { yPercent: -100, duration: 1.15 }, "-=0.05");
      }, overlayRef);
    };

    const onWheel = (event) => {
      if (Math.abs(event.deltaY) > 2 || Math.abs(event.deltaX) > 2) {
        event.preventDefault();
        enter();
      }
    };
    const onTouchMove = (event) => {
      event.preventDefault();
      enter();
    };
    const onKeyDown = (event) => {
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(event.key)) {
        event.preventDefault();
        enter();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    cleanupInputRef.current = () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };

    return () => cleanupInputRef.current();
  }, []);

  if (!visible) return null;

  return (
    <div ref={overlayRef} className="cinematic-intro fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-black text-center text-white" role="presentation">
      <div className="cinematic-intro__content p-8">
        <p className="cinematic-intro__eyebrow mb-6 text-[.68rem] font-semibold uppercase tracking-[.35em] text-white/50" dir="ltr">{name}</p>
        <div className="cinematic-intro__name flex justify-center text-[clamp(2.75rem,10vw,9rem)] font-semibold leading-[.9] tracking-[-.08em] [unicode-bidi:isolate]" aria-label={name} dir="ltr">
          {letters.map((letter, index) => (
            <span className="cinematic-intro__letter inline-block" key={`${letter}-${index}`}>{letter === " " ? "\u00a0" : letter}</span>
          ))}
        </div>
        <p className="cinematic-intro__title mt-7 text-[clamp(.85rem,1.4vw,1.1rem)] tracking-[.04em] text-white/65">Creative Developer · Frontend Engineer</p>
        <span className="cinematic-intro__line mx-auto mt-8 block h-px w-[min(12rem,42vw)] bg-linear-to-r from-transparent via-(--accent) to-transparent" />
        <p className="cinematic-intro__hint mt-10 text-[.68rem] uppercase tracking-[.25em] text-white/40">Scroll to enter</p>
      </div>
    </div>
  );
}
