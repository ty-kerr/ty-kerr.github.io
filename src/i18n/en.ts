import type { Dictionary } from "@/i18n/types";

export const en: Dictionary = {
  meta: {
    title: "Attenco Solutions",
    description:
      "Outsourcing and recruitment in Bangkok. Attenco Solutions, attention to you.",
  },
  header: {
    nav: {
      services: "Services",
      how: "How we work",
      roles: "Roles",
      about: "About",
    },
    cta: "Let's talk",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  hero: {
    badge: "Outsourcing & recruitment in Bangkok",
    headline: [
      { text: "Hiring,", spaceAfter: true },
      { text: "with", spaceAfter: true },
      { text: "real", spaceAfter: true, breakAfter: "wide" },
      { text: "attention", highlight: true, spaceAfter: true },
      { text: "to", spaceAfter: true },
      { text: "you." },
    ],
    intro:
      "Whether you need reliable support staff or top-level professionals, we take the time to understand your business and deliver people who fit.",
    primaryCta: "Find talent",
    secondaryCta: "See our services",
    imageAlt: "An Attenco consultant shaking hands with a new hire",
  },
  stats: {
    professionals: "IT professionals managed",
    clients: "Major clients across industries",
    years: "Years of industry experience",
    turnaround: "Faster hiring turnaround",
  },
  services: {
    badge: "Our services",
    heading: "Flexible help, whatever stage you're at.",
    items: {
      outsourcing: {
        title: "Outsourcing",
        description:
          "Skilled professionals who become an extension of your team, without the overhead of traditional hiring. Cost-effective, reliable support.",
        cta: "Talk about outsourcing",
        imageAlt: "Outsourced team members working together at a laptop",
      },
      recruitment: {
        title: "Headhunt & Recruitment",
        description:
          "Top-tier talent for critical roles. We identify, approach and secure high-calibre people who align with your culture and goals.",
        cta: "Talk about a search",
        imageAlt: "Recruiters meeting candidates around a table",
      },
    },
  },
  why: {
    heading: "Why teams choose Attenco",
    items: {
      flexible: {
        title: "Flexible",
        description: "We scale teams up or down as your business evolves.",
      },
      responsive: {
        title: "Responsive",
        description: "We adapt quickly when your requirements change.",
      },
      tailored: {
        title: "Tailored",
        description:
          "Every shortlist is matched to your culture, not just the job spec.",
      },
    },
  },
  process: {
    heading: "How we work",
    intro: "We streamline hiring so you can focus on growth.",
    steps: [
      "Requirement gathering",
      "Candidate pre-screening",
      "Candidate submission",
      "Client review & interview decision",
      "Interview process",
      "Post-interview outcome",
    ],
    outcome: "Successful onboarding",
  },
  roles: {
    heading: "Roles we recruit for",
    intro: "Technical, non-technical, and everything in between.",
    groups: { technical: "Technical", nonTechnical: "Non-technical" },
    imageAlt:
      "Professionals in different roles: a video meeting, a developer, an analyst, warehouse managers and an office administrator",
  },
  footer: {
    heading: "The best talent is just one conversation away.",
    intro: "We'd love to hear from you.",
    call: "Call us",
  },
};
