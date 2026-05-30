"use client";

import { useLanguage } from "../context/LanguageProvider";

export function LanguageToggle() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-white/70 transition hover:text-white min-h-[32px]"
      aria-label={`Switch to ${language === "en" ? "Arabic" : "English"}`}
    >
      {language === "en" ? "AR" : "EN"}
    </button>
  );
}
