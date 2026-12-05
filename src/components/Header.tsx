import Image from "next/image";
import { useState } from "react";

import { navLinks } from "@/content";

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className="bg-cream/95 nav:static sticky top-0 z-20"
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <div className="wrap nav:h-[88px] flex h-16 items-center justify-between gap-6">
        <a href="#top" onClick={closeMenu}>
          <Image
            src="/Logo.webp"
            alt="Attenco"
            width={500}
            height={71}
            priority
            className="nav:h-[26px] h-5 w-auto"
          />
        </a>
        <nav className="nav:flex hidden gap-2 rounded-full bg-white p-1.5 text-[15px] font-medium">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-brand px-[18px] py-2.5"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={closeMenu}
            className="bg-ink nav:px-6 nav:py-3.5 nav:text-[15px] rounded-full px-4 py-[11px] text-sm font-semibold text-white"
          >
            Let&apos;s talk
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="nav:hidden flex size-11 cursor-pointer items-center justify-center rounded-full bg-white"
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
          className="nav:hidden absolute inset-x-5 top-16 flex flex-col rounded-3xl bg-white p-3 font-medium shadow-[0_16px_40px_rgba(29,36,51,0.18)]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="hover:text-brand px-4 py-3"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
