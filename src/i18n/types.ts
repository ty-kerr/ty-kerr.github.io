import type { navIds, reasons, roleGroups, services, stats } from "@/content";

export type Locale = "en" | "th";

type Id<T extends readonly { id: string }[]> = T[number]["id"];

/**
 * One animated unit of the headline. Thai puts no spaces between words, so each
 * language lists its own units instead of splitting a sentence on spaces.
 */
export type HeadlineWord = {
  text: string;
  highlight?: true;
  spaceAfter?: true;
  /** "wide" breaks the line from tablet width up, "always" at every width. */
  breakAfter?: "wide" | "always";
};

export type Dictionary = {
  meta: { title: string; description: string };
  header: {
    nav: Record<(typeof navIds)[number], string>;
    cta: string;
    openMenu: string;
    closeMenu: string;
    language: string;
  };
  hero: {
    badge: string;
    headline: HeadlineWord[];
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  stats: Record<Id<typeof stats>, string>;
  services: {
    badge: string;
    heading: string;
    items: Record<
      Id<typeof services>,
      { title: string; description: string; cta: string; imageAlt: string }
    >;
  };
  why: {
    heading: string;
    items: Record<Id<typeof reasons>, { title: string; description: string }>;
  };
  process: {
    heading: string;
    intro: string;
    steps: [string, string, string, string, string, string];
    outcome: string;
  };
  roles: {
    heading: string;
    intro: string;
    groups: Record<Id<typeof roleGroups>, string>;
    imageAlt: string;
  };
  footer: { heading: string; intro: string; call: string };
};
