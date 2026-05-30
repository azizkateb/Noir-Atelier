"use client";

import { useLanguage } from "../context/LanguageProvider";
import { FAQAccordion } from "../components/FAQAccordion";
import { Reveal } from "../components/Reveal";
import { StaggerContainer } from "../components/StaggerContainer";
import { faqs } from "../data/faqs";

export function FAQ() {
  const { t } = useLanguage();

  return (
    <section id="faq" className="section-space">
      <div className="site-shell grid gap-8 md:gap-10 xl:grid-cols-[.8fr_1.2fr]">
        <StaggerContainer className="space-y-4">
          <Reveal viewport={false} duration={0.65}>
            <span className="eyebrow">{t("faq.eyebrow")}</span>
          </Reveal>
          <Reveal viewport={false} duration={0.75}>
            <h2 className="font-bebas text-2xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-4xl lg:text-6xl">
              {t("faq.heading")}
            </h2>
          </Reveal>
          <Reveal viewport={false} duration={0.7}>
            <p className="copy-muted max-w-xl">
              {t("faq.copy")}
            </p>
          </Reveal>
        </StaggerContainer>

        <Reveal duration={0.75}>
          <FAQAccordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
