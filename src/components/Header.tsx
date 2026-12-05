import Image from "next/image";
import { useState } from "react";

import { LanguageSwitch } from "@/components/LanguageSwitch";
import { navIds } from "@/content";
import { useDictionary } from "@/i18n";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const { header } = useDictionary();

  return (
    <header
      className="bg-cream/95 sticky top-0 z-20 lg:static"
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <div className="wrap flex h-16 items-center justify-between gap-3 lg:h-[88px] lg:gap-6">
        <a href="#top" onClick={closeMenu}>
          <Image
            src="/Logo.webp"
            alt="Attenco"
            width={500}
            height={71}
            priority
            className="h-4 w-auto min-[360px]:h-5 lg:h-[26px]"
          />
        </a>
        <nav className="hidden gap-2 rounded-full bg-white p-1.5 text-[15px] font-medium lg:flex">
          {navIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="hover:text-brand px-[18px] py-2.5"
            >
              {header.nav[id]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitch className="hidden lg:flex" />
          <a
            href="#contact"
            onClick={closeMenu}
            className="bg-ink rounded-full px-4 py-[11px] text-sm font-semibold whitespace-nowrap text-white lg:px-6 lg:py-3.5 lg:text-[15px]"
          >
            {header.cta}
          </a>
          <button
            type="button"
            aria-label={menuOpen ? header.closeMenu : header.openMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-white lg:hidden"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path
                d={
                  menuOpen ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="mobile-menu"
          className="absolute inset-x-5 top-16 flex flex-col rounded-3xl bg-white p-3 font-medium shadow-[0_16px_40px_rgba(29,36,51,0.18)] lg:hidden"
        >
          {navIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              className="hover:text-brand px-4 py-3"
            >
              {header.nav[id]}
            </a>
          ))}
          <div className="bg-cream mt-2 self-start rounded-full">
            <LanguageSwitch className="flex !bg-transparent" />
          </div>
        </nav>
      )}
    </header>
  );
};
