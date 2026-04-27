"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import SectionTitle from "./section-title";

export default function Contact() {
  const t = useTranslations("Contact");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    if (!isSent) return undefined;

    const timeoutId = setTimeout(() => {
      setIsSent(false);
    }, 2500);

    return () => clearTimeout(timeoutId);
  }, [isSent]);

  const gmailAddress = "moaazelsabahy1@gmail.com";

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(`Portfolio Contact from ${email || "visitor"}`);
    const body = encodeURIComponent(message || "Hello, I want to contact you.");
    const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${gmailAddress}&su=${subject}&body=${body}`;

    window.open(composeUrl, "_blank", "noopener,noreferrer");
    setIsSent(true);
  };

  return (
    <section id="contact" className="section-spacing scroll-mt-24 px-4 sm:px-8 lg:px-12">
      <motion.div
        className="mx-auto max-w-xl"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl">
          <SectionTitle title={t("title")} />
        </h2>
        <p className="mt-4 text-center text-[var(--muted)]">{t("subtitle")}</p>

        <motion.form
          onSubmit={handleSubmit}
          className="mt-10 space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 p-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-[var(--muted)]">
              {t("emailLabel")}
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder={t("placeholderEmail")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]/50"
            />
          </div>
          <div>
            <label htmlFor="msg" className="mb-2 block text-sm text-[var(--muted)]">
              {t("messageLabel")}
            </label>
            <textarea
              id="msg"
              name="message"
              rows={4}
              placeholder={t("placeholderMessage")}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]/50"
            />
          </div>
          <motion.button
            type="submit"
            className={`w-full rounded-xl py-3.5 text-sm font-medium text-white shadow-lg transition-colors ${
              isSent
                ? "bg-linear-to-l from-emerald-500 to-green-600 shadow-emerald-500/30"
                : "bg-gradient-to-l from-[var(--accent)] to-cyan-600 shadow-cyan-500/20"
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {isSent ? t("submitSent") : t("submit")}
          </motion.button>
        </motion.form>
      </motion.div>
    </section>
  );
}
