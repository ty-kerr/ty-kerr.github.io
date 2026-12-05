import { createContext, useContext } from "react";

import { en } from "@/i18n/en";
import { th } from "@/i18n/th";
import type { Locale } from "@/i18n/types";

export type { Locale };

export const locales: Record<
  Locale,
  { path: string; shortName: string; name: string }
> = {
  en: { path: "/", shortName: "EN", name: "English" },
  th: { path: "/th/", shortName: "ไทย", name: "ภาษาไทย" },
};

export const dictionaries = { en, th };

/** The one place that maps a Next.js route to its language. */
export const localeFromRoute = (route: string): Locale =>
  route === "/th" || route.startsWith("/th/") ? "th" : "en";

const LocaleContext = createContext<Locale>("en");

export const LocaleProvider = LocaleContext.Provider;

export const useLocale = () => useContext(LocaleContext);

export const useDictionary = () => dictionaries[useLocale()];
