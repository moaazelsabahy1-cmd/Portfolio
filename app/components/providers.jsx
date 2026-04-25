"use client";

import { ThemeProvider } from "next-themes";
import { NextIntlClientProvider } from "next-intl";

export function Providers({ children, locale, messages }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableColorScheme>
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone="Africa/Cairo"
      >
        {children}
      </NextIntlClientProvider>
    </ThemeProvider>
  );
}
