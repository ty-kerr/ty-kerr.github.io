import type { MouseEvent } from "react";

import { locales, useDictionary, useLocale, type Locale } from "@/i18n";

// Keeps the visitor at the same section in the other language.
const keepSection = (event: MouseEvent<HTMLAnchorElement>) => {
  event.currentTarget.hash = window.location.hash;
};

export const LanguageSwitch = ({ className = "" }: { className?: string }) => {
  const current = useLocale();
  const { header } = useDictionary();

  return (
    <div
      role="group"
      aria-label={header.language}
      className={`gap-1 rounded-full bg-white p-1.5 text-sm font-semibold ${className}`}
    >
      {(Object.keys(locales) as Locale[]).map((locale) => (
        // A full page load, so the <html lang> attribute and fonts change too.
        <a
          key={locale}
          href={locales[locale].path}
          hrefLang={locale}
          lang={locale}
          aria-label={locales[locale].name}
          aria-current={locale === current ? "true" : undefined}
          onClick={keepSection}
          className="aria-[current]:bg-ink hover:text-brand min-w-10 rounded-full px-3 py-2 text-center aria-[current]:text-white"
        >
          {locales[locale].shortName}
        </a>
      ))}
    </div>
  );
};
