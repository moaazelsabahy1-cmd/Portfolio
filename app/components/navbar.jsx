"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { ThemeToggle } from "./theme-toggle";

export default function Navbar() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState(null);

  const links = [
    { href: "/", key: "home" },
    { href: "/#about", key: "about" },
    { href: "/#projects", key: "projects" },
    { href: "/#contact", key: "contact" },
  ];

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="navbar-header fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8"
    >
      <nav className="navbar-shell mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-5">
        <Link href="/" aria-label={t("logo")} className="navbar-brand whitespace-nowrap">
          <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <span className="navbar-signature">
              {t("logo")}
            </span>
          </motion.span>
        </Link>

        <ul className="navbar-links hidden items-center gap-1 p-1 text-sm lg:flex">
          {links.map((l, i) => (
            <motion.li
              key={l.key}
              className="navbar-link-item"
              onHoverStart={() => setHoveredLink(l.key)}
              onHoverEnd={() => setHoveredLink(null)}
              onFocus={() => setHoveredLink(l.key)}
              onBlur={() => setHoveredLink(null)}
            >
              <motion.a
                href={l.href}
                className="navbar-link"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 * i + 0.2 }}
                whileHover={{ y: -1 }}
              >
                {hoveredLink === l.key && (
                  <motion.span
                    layoutId="navbar-hover-pill"
                    className="navbar-link-highlight"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="navbar-link-label">{t(l.key)}</span>
              </motion.a>
            </motion.li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <motion.a
            href="#contact"
            className="navbar-cta"
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {t("cta")}
            <motion.span aria-hidden="true" whileHover={{ x: 3, y: -3 }}>
              <ArrowUpRight size={15} />
            </motion.span>
          </motion.a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="navbar-menu-toggle flex flex-col gap-1.5 p-2"
            aria-label={t("menu")}
            aria-expanded={open}
            aria-controls="navbar-mobile-menu"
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
        id="navbar-mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className="navbar-mobile-panel mx-auto mt-2 max-w-6xl overflow-hidden lg:hidden"
      >
        <ul className="flex flex-col gap-1 p-4">
          {links.map((l, i) => (
            <motion.li
              key={l.key}
              animate={{ opacity: open ? 1 : 0, y: open ? 0 : 8 }}
              transition={{ duration: 0.22, delay: open ? i * 0.045 : 0 }}
            >
              <a
                href={l.href}
                className="navbar-mobile-link block rounded-lg px-3 py-2.5"
                onClick={() => setOpen(false)}
              >
                {t(l.key)}
              </a>
            </motion.li>
          ))}
          <li className="pt-2">
            <a
              href="#contact"
              className="navbar-mobile-cta block rounded-xl py-3 text-center text-sm font-medium"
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
