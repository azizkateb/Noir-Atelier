"use client";

import { useLanguage } from "../context/LanguageProvider";
import { Reveal } from "../components/Reveal";
import { StaggerContainer } from "../components/StaggerContainer";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 py-8">
      <StaggerContainer className="site-shell flex flex-col gap-3 text-sm uppercase tracking-[0.22em] text-mist md:flex-row md:items-center md:justify-between">
        <Reveal viewport={false} duration={0.6} distance={24}>
          <span>{t("footer.name")}</span>
        </Reveal>
        <Reveal viewport={false} duration={0.6} distance={24}>
          <span>{t("footer.tech")}</span>
        </Reveal>
      </StaggerContainer>
    </footer>
  );
}
