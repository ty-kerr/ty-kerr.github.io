import Image from "next/image";
import { useEffect, useState } from "react";

import { contact } from "@/content";
import { useDictionary } from "@/i18n";

const rowClass = "flex items-start gap-3 [&>svg]:mt-0.5";

const icons = {
  phone:
    "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z",
  email: "M3 6h18v12H3zM3 7l9 6 9-6",
  address:
    "M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11zM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z",
};

const Icon = ({ path }: { path: string }) => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="flex-none"
  >
    <path d={path} />
  </svg>
);

export const Footer = () => {
  // Start from the year in the prerendered HTML so the first client render
  // matches it, then move to the visitor's current year.
  const [year, setYear] = useState(process.env.BUILD_YEAR);
  useEffect(() => setYear(String(new Date().getFullYear())), []);
  const { footer } = useDictionary();

  return (
    <footer
      id="contact"
      className="bg-brand rounded-t-[32px] text-white md:rounded-t-[48px]"
    >
      <div className="wrap flex flex-col gap-10 pt-10 pb-8 md:gap-12 md:pt-[72px] md:pb-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div className="flex flex-col gap-5">
            <h2 className="text-[30px] leading-[1.12] font-extrabold tracking-[-0.03em] md:text-5xl md:leading-[1.08]">
              {footer.heading}
            </h2>
            <p className="text-brand-pale leading-normal md:text-lg md:leading-[1.6]">
              {footer.intro}
            </p>
            <a
              href={contact.phoneHref}
              className="flex items-center justify-center gap-2.5 rounded-full bg-white/15 px-6 py-3.5 font-semibold md:self-start"
            >
              <Icon path={icons.phone} />
              <span className="md:hidden">{footer.call}</span>
              <span className="hidden md:inline">{contact.phone}</span>
            </a>
          </div>
          <address className="text-brand-pale flex flex-col gap-3 text-sm leading-[1.6] not-italic md:text-[15px] lg:justify-self-end">
            {/* Wider screens already show the number on the call button. */}
            <a href={contact.phoneHref} className={`${rowClass} md:hidden`}>
              <Icon path={icons.phone} />
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className={rowClass}>
              <Icon path={icons.email} />
              <span className="break-all">{contact.email}</span>
            </a>
            <p className={rowClass}>
              <Icon path={icons.address} />
              <span lang="en">{contact.address}</span>
            </p>
          </address>
        </div>
        <div className="text-brand-pale flex flex-col items-start gap-4 border-t border-white/15 pt-8 text-[13px] md:flex-row md:items-center md:justify-between md:text-sm">
          {/* The logo is blue and green, so it needs a light backing here. */}
          <span className="rounded-full bg-white px-5 py-3">
            <Image
              src="/Logo.webp"
              alt="Attenco"
              width={500}
              height={71}
              className="h-5 w-auto"
            />
          </span>
          <span>© {year} Attenco Solutions Ltd. · Attention to You</span>
        </div>
      </div>
    </footer>
  );
};
