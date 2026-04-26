"use client";

import { motion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");
  const locale = useLocale();
  const year = new Date().getFullYear();

  const social = [
    { key: "github", href: "https://github.com/moaazelsabahy1-cmd" },
    { key: "whatsapp", href: "https://wa.me/201273297532" },
    { key: "linkedin", href: "https://www.linkedin.com/in/moaaz-elsabahy-240340340" },
  ];

  return (
    <footer className="border-t border-(--border) bg-(--bg) px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-3xl border border-(--border) bg-(--bg-elevated) p-5 shadow-xl shadow-black/10 sm:p-8">
        <motion.div
          className="flex flex-col items-center justify-between gap-4 sm:flex-row"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 text-base font-semibold text-(--muted) sm:gap-6 sm:text-lg">
            {social.map((x) => (
              <motion.a
                key={x.key}
                href={x.href}
                className="hover:text-(--accent)"
                whileHover={{ y: -2 }}
                target="_blank"
                rel="noreferrer noopener"
              >
                {t(x.key)}
              </motion.a>
            ))}
          </div>
        </motion.div>
        <p
          className={`mt-5 text-center text-xs text-(--muted) sm:mt-6 ${
            locale === "ar" ? "sm:text-left" : "sm:text-right"
          }`}
        >
          {t("designedBy", { year })}
        </p>
      </div>
    </footer>
  );
}
