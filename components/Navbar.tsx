"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useLanguage } from "../context/LanguageProvider";
import { LanguageToggle } from "./LanguageToggle";
import { useEffect, useCallback, useState } from "react";

const navLinks = [
  { href: "#work", key: "nav.work" },
  { href: "#skills", key: "nav.skills" },
  { href: "#journal", key: "nav.journal" },
  { href: "#faq", key: "nav.faq" },
];

export function Navbar() {
  const { t, language } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenu();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, closeMenu]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-canvas/80 backdrop-blur-xl">
      <div className="site-shell flex items-center justify-between py-4 md:py-5">
        <a
          href="#top"
          className={`text-2xl font-normal text-ink ${
            language === "ar"
              ? "font-arabic tracking-normal normal-case"
              : "font-bebas uppercase tracking-[0.18em]"
          }`}
        >
          Noir Atelier
        </a>

        <nav className="hidden items-center gap-x-5 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-mist transition-premium-fast hover:text-ink md:text-sm ${
                language === "ar"
                  ? "font-arabic text-sm font-medium tracking-normal normal-case"
                  : "text-[0.68rem] uppercase tracking-[0.24em] md:tracking-[0.28em]"
              }`}
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex md:gap-6">
          <LanguageToggle />
          <a
            href="#contact"
            className={`items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition-premium hover:border-white/40 hover:bg-white/5 md:inline-flex ${
              language === "ar" ? "font-arabic font-semibold tracking-normal normal-case" : ""
            }`}
          >
            {t("nav.startProject")} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink transition-premium hover:border-white/40 hover:bg-white/5"
          >
            {t("nav.contact")} <ArrowUpRight className="h-4 w-4" />
          </a>
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] p-2 text-white/70 transition hover:text-white"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="absolute inset-x-0 top-full border-b border-white/10 bg-canvas/95 backdrop-blur-xl md:hidden"
          role="navigation"
          aria-label="Mobile navigation"
        >
          <div className="site-shell flex flex-col gap-1 py-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={`py-3 text-mist transition-premium-fast hover:text-ink ${
                  language === "ar"
                    ? "font-arabic text-base font-medium tracking-normal normal-case"
                    : "text-sm uppercase tracking-[0.24em]"
                }`}
              >
                {t(link.key)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className={`mt-2 inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-ink transition-premium hover:border-white/40 hover:bg-white/5 ${
                language === "ar"
                  ? "font-arabic text-base font-semibold tracking-normal normal-case"
                  : "text-sm uppercase tracking-[0.24em]"
              }`}
            >
              {t("nav.startProject")} <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
