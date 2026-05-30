"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, registerGsapPlugins } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/animations";
import { useLanguage } from "../context/LanguageProvider";
import { SkillsInlineReveal } from "../components/SkillsInlineReveal";
import { skills } from "../data/skills";

export function CoreSkills() {
  const { t, language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const firstRef = useRef<HTMLSpanElement | null>(null);
  const secondRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || !firstRef.current || !secondRef.current) return;

    registerGsapPlugins();
    const reducedMotion = prefersReducedMotion();
    const isRtl = language === "ar";
    const mm = gsap.matchMedia();

    if (reducedMotion) {
      gsap.set([firstRef.current, secondRef.current], {
        xPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
      });
      return;
    }

    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        const travel = isRtl ? 120 : -120;
        gsap.set(firstRef.current, {
          xPercent: travel,
          opacity: 0,
          filter: "blur(10px)",
          scale: 0.95,
        });
        gsap.set(secondRef.current, {
          xPercent: isRtl ? -120 : 120,
          opacity: 0,
          filter: "blur(10px)",
          scale: 0.95,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 20%",
            scrub: 1.5,
            invalidateOnRefresh: true,
          },
        });

        tl.to(firstRef.current, { xPercent: 0, opacity: 1, filter: "blur(0px)", scale: 1, ease: "none" }, 0);
        tl.to(secondRef.current, { xPercent: 0, opacity: 1, filter: "blur(0px)", scale: 1, ease: "none" }, 0);

        ScrollTrigger.refresh();
      });

      mm.add("(max-width: 767px)", () => {
        const travel = isRtl ? 60 : -60;
        gsap.set(firstRef.current, {
          xPercent: travel,
          opacity: 0,
          filter: "blur(6px)",
          scale: 0.95,
        });
        gsap.set(secondRef.current, {
          xPercent: isRtl ? -60 : 60,
          opacity: 0,
          filter: "blur(6px)",
          scale: 0.95,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 90%",
            end: "top 20%",
            scrub: 1.2,
            invalidateOnRefresh: true,
          },
        });

        tl.to(firstRef.current, { xPercent: 0, opacity: 1, filter: "blur(0px)", scale: 1, ease: "none" }, 0);
        tl.to(secondRef.current, { xPercent: 0, opacity: 1, filter: "blur(0px)", scale: 1, ease: "none" }, 0);

        ScrollTrigger.refresh();
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [language]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0d0d0d] px-4 py-32 text-white"
    >
      <div className="pointer-events-none absolute left-1/2 top-[22%] h-[40vh] w-[70vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-3xl" />

      <div className="relative z-20 mb-12 flex items-center justify-center gap-[0.2em] overflow-hidden text-center font-bebas text-[clamp(3rem,12vw,10rem)] font-normal uppercase leading-[0.8] tracking-[-0.02em] text-white md:mb-16 md:text-[clamp(5rem,14vw,16rem)]">
        <span ref={firstRef}>{t("skills.titleCore")}</span>
        <span ref={secondRef}>{t("skills.titleSkills")}</span>
      </div>

      <div className="relative z-30 mx-auto w-full max-w-5xl">
        <SkillsInlineReveal skills={skills} />
      </div>
    </section>
  );
}
