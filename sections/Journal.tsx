"use client";

import { useLanguage } from "../context/LanguageProvider";
import { Reveal } from "../components/Reveal";
import { StaggerContainer } from "../components/StaggerContainer";
import { journalEntries } from "../data/journal";

export function Journal() {
  const { t } = useLanguage();

  return (
    <section id="journal" className="section-space">
      <div className="site-shell space-y-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <StaggerContainer className="space-y-4">
            <Reveal viewport={false} duration={0.65}>
              <span className="eyebrow">{t("journal.eyebrow")}</span>
            </Reveal>
            <Reveal viewport={false} duration={0.75}>
              <h2 className="max-w-3xl font-bebas text-2xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-4xl lg:text-6xl">
                {t("journal.heading")}
              </h2>
            </Reveal>
          </StaggerContainer>
          <Reveal duration={0.7}>
            <p className="copy-muted max-w-xl">
              {t("journal.copy")}
            </p>
          </Reveal>
        </div>

        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.12}>
          {journalEntries.map((entry, i) => (
            <Reveal viewport={false} key={entry.title} duration={0.75}>
              <article className="frame flex h-full flex-col gap-6 p-6 md:gap-8 md:p-8">
                <span className="text-sm uppercase tracking-[0.22em] text-mist">
                  {t(`journal.entry${["One", "Two", "Three"][i]}Date`)}
                </span>
                <div className="space-y-4">
                  <h3 className="font-bebas text-2xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-3xl">
                    {t(`journal.entry${["One", "Two", "Three"][i]}Title`)}
                  </h3>
                  <p className="copy-muted">
                    {t(`journal.entry${["One", "Two", "Three"][i]}Summary`)}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
