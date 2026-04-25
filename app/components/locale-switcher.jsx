"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { motion } from "framer-motion";

export function LocaleSwitcher() {
  const t = useTranslations("locale");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <motion.button
      type="button"
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-3 py-1.5 text-xs font-medium text-[var(--muted)] backdrop-blur-sm transition-colors hover:text-[var(--text)]"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      aria-label={nextLocale === "en" ? t("switchToEn") : t("switchToAr")}
    >
      {nextLocale === "en" ? t("switchToEn") : t("switchToAr")}
    </motion.button>
  );
}
