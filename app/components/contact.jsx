"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, BriefcaseBusiness, Code2, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import SectionTitle from "./section-title";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const t = useTranslations("Contact");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const formRef = useRef(null);

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      timeline
        .fromTo(copyRef.current, { autoAlpha: 0, x: -30 }, { autoAlpha: 1, x: 0, duration: 0.7, ease: "power3.out" })
        .fromTo(copyRef.current?.querySelectorAll("[data-contact-reveal]"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.48, stagger: 0.1, ease: "power3.out" }, "<0.12")
        .fromTo(formRef.current, { autoAlpha: 0, y: 34, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out" }, "<0.08")
        .fromTo(formRef.current?.querySelectorAll("[data-form-field]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" }, "<0.15");
    }, sectionRef);

    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!isSent) return undefined;

    const timeoutId = setTimeout(() => setIsSent(false), 2500);
    return () => clearTimeout(timeoutId);
  }, [isSent]);

  const gmailAddress = "moaazelsabahy1@gmail.com";

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio Contact from ${email || "visitor"}`);
    const body = encodeURIComponent(message || "Hello, I want to contact you.");
    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${gmailAddress}&su=${subject}&body=${body}`;

    window.open(composeUrl, "_blank", "noopener,noreferrer");
    setIsSent(true);
  };

  const contacts = [
    { label: gmailAddress, href: `mailto:${gmailAddress}`, Icon: Mail, external: false },
    { label: "GitHub", href: "https://github.com/moaazelsabahy1-cmd", Icon: Code2, external: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/moaaz-elsabahy-240340340", Icon: BriefcaseBusiness, external: true },
  ];

  return (
    <section id="contact" ref={sectionRef} data-reveal className="section-spacing relative isolate scroll-mt-24 overflow-hidden px-4 sm:px-8 lg:px-12">
      <div aria-hidden="true" className="pointer-events-none absolute -left-36 top-1/4 h-80 w-80 rounded-full blur-3xl opacity-20" style={{ background: "var(--hero-glow)" }} />
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div ref={copyRef} className="relative">
          <p data-contact-reveal className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-(--accent)">Get in touch</p>
          <h2 data-contact-reveal className="text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            <SectionTitle title={t("title")} />
          </h2>
          <p data-contact-reveal className="mt-5 max-w-md text-base leading-relaxed text-(--muted) sm:text-lg">{t("subtitle")}</p>

          <div data-contact-reveal className="mt-8 flex flex-col items-start gap-3">
            {contacts.map(({ label, href, Icon, external }) => (
              <a
                key={label}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer noopener" : undefined}
                className="group inline-flex items-center gap-3 rounded-full border border-(--border) bg-(--bg-elevated)/55 px-4 py-2.5 text-sm text-(--muted) backdrop-blur-md transition-colors hover:border-(--accent)/60 hover:text-(--text)"
              >
                <Icon size={16} className="text-(--accent)" />
                {label}
                {external && <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
              </a>
            ))}
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="relative rounded-3xl border border-(--border) bg-(--bg-elevated)/75 p-5 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-8 lg:p-9"
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-px bg-linear-to-r from-transparent via-(--accent) to-transparent opacity-70" />
          <div data-form-field>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-(--text)">{t("emailLabel")}</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder={t("placeholderEmail")}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="w-full rounded-xl border border-(--border) bg-(--bg)/80 px-4 py-3.5 text-(--text) outline-none transition placeholder:text-(--muted)/70 focus:border-(--accent)/70 focus:ring-2 focus:ring-(--accent)/15"
            />
          </div>
          <div data-form-field className="mt-5">
            <label htmlFor="msg" className="mb-2 block text-sm font-medium text-(--text)">{t("messageLabel")}</label>
            <textarea
              id="msg"
              name="message"
              rows={4}
              placeholder={t("placeholderMessage")}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
              className="w-full resize-y rounded-xl border border-(--border) bg-(--bg)/80 px-4 py-3.5 text-(--text) outline-none transition placeholder:text-(--muted)/70 focus:border-(--accent)/70 focus:ring-2 focus:ring-(--accent)/15"
            />
          </div>
          <motion.button
            data-form-field
            type="submit"
            className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-(--bg) shadow-lg transition-opacity hover:opacity-90 ${isSent ? "bg-emerald-400 shadow-emerald-500/20" : "bg-linear-to-r from-(--accent) to-(--accent-2) shadow-(--accent)/20"}`}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.99 }}
          >
            {isSent ? t("submitSent") : t("submit")}
            <ArrowUpRight size={16} />
          </motion.button>
        </form>
      </div>
    </section>
  );
}
