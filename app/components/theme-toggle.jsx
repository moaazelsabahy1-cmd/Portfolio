"use client";

import { useTheme } from "@teispace/next-themes";
import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const themes = ["light", "dark"];

export function ThemeToggle() {
  const t = useTranslations("theme");
  const { theme, setTheme, resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const active = mounted ? (theme ?? resolvedTheme ?? "dark") : "dark";

  return (
    <div
      className="flex items-center gap-1 rounded-full border border-(--border) bg-(--bg-elevated)/80 p-1 backdrop-blur-sm"
      role="group"
      aria-label={t("label")}
    >
      {themes.map((name) => {
        const isOn = active === name;
        const isLight = name === "light";
        const activeTextClass = isOn
          ? isLight
            ? "text-black"
            : "text-white"
          : "text-[var(--muted)]";

        return (
          <motion.button
            key={name}
            type="button"
            onClick={() => setTheme(name)}
            className={`relative rounded-full px-2.5 py-1 text-[11px] font-medium sm:text-xs ${
              activeTextClass
            } hover:text-(--text)`}
            whileTap={{ scale: 0.95 }}
            aria-pressed={isOn}
          >
            {isOn && (
              <motion.span
                layoutId="theme-pill"
                className="absolute inset-0 rounded-full bg-linear-to-l from-(--accent) to-(--accent-2)"
                transition={{ type: "spring", stiffness: 400, damping: 35 }}
              />
            )}
            <span className="relative z-10">{t(name)}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

