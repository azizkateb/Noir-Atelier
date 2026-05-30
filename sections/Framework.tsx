"use client";

import { useEffect, useRef, useMemo } from "react";
import { gsap, registerGsapPlugins, ScrollTrigger } from "../lib/gsap";
import {
  motionDistances,
  motionDurations,
  prefersReducedMotion,
} from "../lib/animations";
import { useLanguage } from "../context/LanguageProvider";

export function Framework() {
  const { t } = useLanguage();

  const steps = useMemo(
    () => [
      {
        label: "01",
        title: t("framework.stepOneTitle"),
        copy: t("framework.stepOneCopy"),
      },
      {
        label: "02",
        title: t("framework.stepTwoTitle"),
        copy: t("framework.stepTwoCopy"),
      },
      {
        label: "03",
        title: t("framework.stepThreeTitle"),
        copy: t("framework.stepThreeCopy"),
      },
    ],
    [t],
  );
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    registerGsapPlugins();
    const reducedMotion = prefersReducedMotion();

    const context = gsap.context(() => {
      const heading = root.querySelector<HTMLElement>("[data-framework-heading]");
      const stepsList = gsap.utils.toArray<HTMLElement>("[data-framework-step]");
      const progressVertical = root.querySelector<HTMLElement>("[data-framework-progress-vertical]");
      const progressHorizontal = root.querySelector<HTMLElement>("[data-framework-progress-horizontal]");

      if (heading) {
        gsap.fromTo(
          heading,
          { opacity: 0, y: reducedMotion ? 0 : motionDistances.lg },
          {
            opacity: 1,
            y: 0,
            duration: reducedMotion ? motionDurations.instant : motionDurations.hero,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading,
              start: "top 84%",
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      if (progressVertical) {
        gsap.set(progressVertical, {
          scaleY: 0,
          transformOrigin: "top center",
        });

        gsap.to(progressVertical, {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            end: "bottom 35%",
            scrub: reducedMotion ? false : motionDurations.base,
            invalidateOnRefresh: true,
          },
        });
      }

      if (progressHorizontal) {
        gsap.set(progressHorizontal, {
          scaleX: 0,
          transformOrigin: "left center",
        });

        gsap.to(progressHorizontal, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top 72%",
            end: "bottom 35%",
            scrub: reducedMotion ? false : motionDurations.base,
            invalidateOnRefresh: true,
          },
        });
      }

      const isRtl = document.documentElement.dir === "rtl";
      if (isRtl && progressVertical) {
        gsap.set(progressVertical, { transformOrigin: "top center" });
      }
      if (isRtl && progressHorizontal) {
        gsap.set(progressHorizontal, { transformOrigin: isRtl ? "right center" : "left center" });
      }

      const setActiveStep = (activeIndex: string) => {
        root.setAttribute("data-active-step", activeIndex);
        stepsList.forEach((step) => {
          step.dataset.active =
            step.dataset.stepIndex === activeIndex ? "true" : "false";
        });
      };

      stepsList.forEach((step) => {
        const stepIndex = step.dataset.stepIndex;

        gsap.set(step, {
          opacity: 0,
          y: reducedMotion ? 0 : motionDistances.lg,
        });

        gsap.fromTo(
          step,
          { opacity: 0, y: reducedMotion ? 0 : motionDistances.lg },
          {
            opacity: 1,
            y: 0,
            duration: reducedMotion ? motionDurations.instant : motionDurations.hero,
            ease: "power3.out",
            scrollTrigger: {
              trigger: step,
              start: "top 82%",
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );

        ScrollTrigger.create({
          trigger: step,
          start: "top 62%",
          end: "bottom 52%",
          onEnter: () => setActiveStep(stepIndex ?? "0"),
          onEnterBack: () => setActiveStep(stepIndex ?? "0"),
          invalidateOnRefresh: true,
        });
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} id="framework" className="section-space">
      <div className="site-shell space-y-10">
        <div data-framework-heading className="space-y-4">
          <span className="eyebrow">{t("framework.eyebrow")}</span>
          <h2 className="max-w-4xl font-bebas text-2xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-4xl lg:text-6xl">
            {t("framework.heading")}
          </h2>
        </div>

        <div className="relative">
          <div className="mb-8 h-px bg-white/10 md:hidden">
            <div
              data-framework-progress-horizontal
              className="h-px bg-white"
            />
          </div>

          <div className="hidden md:block">
            <div className="absolute inset-inline-start-6 top-0 h-full w-px bg-white/10" />
            <div
              data-framework-progress-vertical
              className="absolute inset-inline-start-6 top-0 h-full w-px bg-white"
            />
          </div>

          <div className="grid gap-6 md:ps-20">
            {steps.map((step, index) => (
              <article
                key={step.label}
                data-framework-step
                data-step-index={index + 1}
                className="framework-step frame relative space-y-6 p-6 transition-premium-slow data-[active=true]:border-white/30 data-[active=true]:bg-white/[0.06] md:p-8 md:space-y-6 lg:p-10"
                data-active={false}
              >
                <div className="flex items-center gap-4">
                  <span className="framework-step-dot inline-flex h-3 w-3 rounded-full border border-white/25 bg-canvas transition-premium-slow" />
                  <span className="text-sm uppercase tracking-[0.3em] text-mist">
                    {step.label}
                  </span>
                </div>
                <div className="space-y-4">
                  <h3 className="font-bebas text-2xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-4xl">
                    {step.title}
                  </h3>
                  <p className="copy-muted max-w-2xl">{step.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
