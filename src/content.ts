// Everything that is the same in both languages. Translated text is in src/i18n.

export const siteUrl = "https://attenco.co.th";

export const contact = {
  email: "attencosolutions@gmail.com",
  phone: "094-351-6001",
  phoneHref: "tel:0943516001",
  address:
    "Floor 23, Vanit Place Aree, 304, Unit 2328 Phahonyothin Rd, Samsen Nai, Phaya Thai, Bangkok 10400",
};

export const navIds = ["services", "how", "roles", "about"] as const;

export const stats = [
  { id: "professionals", value: "500+" },
  { id: "clients", value: "10+" },
  { id: "years", value: "5+" },
  { id: "turnaround", value: "50%" },
] as const;

export const services = [
  {
    id: "outsourcing",
    image: { src: "/services_1.webp", width: 1218, height: 580 },
  },
  {
    id: "recruitment",
    image: { src: "/services_2.webp", width: 1178, height: 571 },
  },
] as const;

export const reasons = [
  {
    id: "flexible",
    tone: "bg-mint text-leaf-dark",
    iconPath: "M4 12h16M12 4v16",
  },
  {
    id: "responsive",
    tone: "bg-mist text-brand",
    iconPath: "M13 3L5 14h6l-1 7 8-11h-6z",
  },
  {
    id: "tailored",
    tone: "bg-sand text-gold",
    iconPath:
      "M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6",
  },
] as const;

// Job titles stay in English in both languages.
export const roleGroups = [
  {
    id: "technical",
    headingTone: "text-brand",
    pillTone: "bg-mist",
    roles: [
      "Software Developer",
      "Data Engineer",
      "Data Analyst",
      "Business Analyst",
      "System Analyst",
      "Quality Assurance",
      "Software Tester",
    ],
  },
  {
    id: "nonTechnical",
    headingTone: "text-leaf-dark",
    pillTone: "bg-mint",
    roles: [
      "Project Manager",
      "PMO",
      "Sales Representative",
      "Marketing Specialist",
      "Accountant",
      "Human Resources",
      "Administrator",
    ],
  },
] as const;
