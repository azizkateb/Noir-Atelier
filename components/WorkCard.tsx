"use client";

import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageProvider";
import { Reveal } from "./Reveal";
import { motionDurations, revealEaseCss } from "../lib/animations";

type WorkCardProps = {
  title: string;
  category: string;
  summary: string;
  image: string | StaticImageData;
  index?: number;
};

export function WorkCard({ title, category, summary, image }: WorkCardProps) {
  const { t, language } = useLanguage();
  return (
    <Reveal className="h-full" viewport={false} duration={motionDurations.slow}>
      <article className="group frame flex h-full flex-col overflow-hidden bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-3 transition-premium-slow hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_34px_120px_rgba(0,0,0,0.55)] md:p-4">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[1.55rem] md:aspect-[4/5]">
          <Image
            src={image}
            alt={title}
            fill
            quality={100}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center transition-transform duration-[620ms] group-hover:scale-[1.035]"
            style={{ transitionTimingFunction: revealEaseCss, objectPosition: "center center" }}
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.02),rgba(0,0,0,0.08)_45%,rgba(0,0,0,0.58))] opacity-80 transition-premium-slow group-hover:opacity-100" />
          <div className="pointer-events-none absolute inset-x-6 top-6 h-px bg-white/20 opacity-50 transition-premium group-hover:opacity-80" />
        </div>

        <div className="flex flex-1 flex-col justify-between gap-10 px-4 pb-4 pt-6 md:px-5">
          <div className="space-y-6">
            <span className="eyebrow transition-premium-fast group-hover:border-white/20 group-hover:bg-white/[0.04] group-hover:text-white/90">
              {category}
            </span>
            <div className="space-y-4">
              <h3 className="font-bebas text-[2.1rem] font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink transition-premium-slow group-hover:-translate-y-1">
                {title}
              </h3>
              <p className="copy-muted max-w-sm text-[0.96rem] transition-premium-fast group-hover:opacity-85">
                {summary}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-5 text-sm uppercase tracking-[0.22em] text-mist transition-premium-slow group-hover:text-white/85">
            <span>{t("featuredWorks.caseStudy")}</span>
            <ArrowUpRight className="h-4 w-4 transition-premium-slow group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </article>
    </Reveal>
  );
}
