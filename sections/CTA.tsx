"use client";

import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageProvider";
import { Reveal } from "../components/Reveal";
import { StaggerContainer } from "../components/StaggerContainer";
import { WordReveal } from "../components/WordReveal";

export function CTA() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="section-space">
      <div className="site-shell">
        <div className="frame px-6 py-10 md:px-12 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
            <StaggerContainer className="space-y-5">
              <Reveal viewport={false} duration={0.65}>
                <span className="eyebrow">{t("cta.eyebrow")}</span>
              </Reveal>
              <WordReveal
                text={t("cta.heading")}
                className="max-w-4xl font-bebas text-2xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-4xl lg:text-6xl"
              />
              <Reveal viewport={false} duration={0.7}>
                <p className="copy-muted max-w-2xl">
                  {t("cta.copy")}
                </p>
              </Reveal>
            </StaggerContainer>

            <Reveal className="flex flex-wrap gap-4 lg:justify-end" duration={0.75}>
              <a href={`mailto:${t("cta.email")}`} className="cta-primary">
                {t("cta.email")} <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#top" className="cta-secondary">
                {t("cta.backToTop")}
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
