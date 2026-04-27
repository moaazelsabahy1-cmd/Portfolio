"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LocaleSwitcher } from "./locale-switcher";
import { ThemeToggle } from "./theme-toggle";

export default function Navbar() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#", key: "home" },
    { href: "#about", key: "about" },
    { href: "#projects", key: "projects" },
    { href: "#contact", key: "contact" },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8"
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-(--border) bg-(--bg-elevated)/75 px-4 py-3 shadow-lg shadow-black/10 backdrop-blur-xl sm:px-5">
        <Link href="/" className="text-sm font-semibold tracking-tight whitespace-nowrap sm:text-lg">
          <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <span className="bg-linear-to-l from-(--accent) to-(--accent-2) bg-clip-text text-transparent">
              {t("logo")}
            </span>
          </motion.span>
        </Link>

        <ul className="hidden items-center gap-8 text-sm text-(--muted) md:flex">
          {links.map((l, i) => (
            <motion.li key={l.key}>
              <motion.a
                href={l.href}
                className="relative transition-colors hover:text-(--text)"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.2 }}
                whileHover={{ y: -1 }}
              >
                {t(l.key)}
              </motion.a>
            </motion.li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <LocaleSwitcher />
          <motion.a
            href="#contact"
            className="rounded-full bg-linear-to-l from-(--accent) to-cyan-600 px-5 py-2 text-sm font-medium text-white shadow-md shadow-cyan-500/20"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            {t("cta")}
          </motion.a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <LocaleSwitcher />
          <button
            type="button"
            className="flex flex-col gap-1.5 p-2"
            aria-label={t("menu")}
            onClick={() => setOpen((o) => !o)}
          >
            <span
              className={`h-0.5 w-6 rounded-full bg-(--text) transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-(--text) transition-opacity ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-(--text) transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-(--border) bg-(--bg-elevated)/95 backdrop-blur-xl md:hidden"
      >
        <ul className="flex flex-col gap-1 p-4">
          {links.map((l) => (
            <li key={l.key}>
              <a
                href={l.href}
                className="block rounded-lg px-3 py-2.5 text-(--muted) hover:bg-white/5 hover:text-(--text)"
                onClick={() => setOpen(false)}
              >
                {t(l.key)}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              className="block rounded-xl bg-linear-to-l from-(--accent) to-cyan-600 py-3 text-center text-sm font-medium text-white"
              onClick={() => setOpen(false)}
            >
              {t("cta")}
            </a>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  );
}
