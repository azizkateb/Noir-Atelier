"use client";

import { useLanguage } from "../context/LanguageProvider";
import { Reveal } from "../components/Reveal";
import { StaggerContainer } from "../components/StaggerContainer";
import { WorkCard } from "../components/WorkCard";
import { works } from "../data/works";

export function FeaturedWorks() {
  const { t } = useLanguage();

  return (
    <section id="work" className="section-space">
      <div className="site-shell space-y-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <StaggerContainer className="space-y-4">
            <Reveal viewport={false} duration={0.65}>
              <span className="eyebrow">{t("featuredWorks.eyebrow")}</span>
            </Reveal>
            <Reveal viewport={false} duration={0.75}>
              <h2 className="max-w-3xl font-bebas text-2xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-4xl lg:text-6xl">
                {t("featuredWorks.heading")}
              </h2>
            </Reveal>
          </StaggerContainer>
          <Reveal duration={0.7}>
            <p className="copy-muted max-w-xl">
              {t("featuredWorks.copy")}
            </p>
          </Reveal>
        </div>

        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.12}>
          {works.map((work, i) => (
            <WorkCard
              key={work.title}
              title={work.title}
              category={work.category}
              summary={work.summary}
              image={work.image}
              index={i}
            />
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
