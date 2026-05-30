"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useMemo } from "react";
import { ScrollTrigger, gsap, registerGsapPlugins } from "../lib/gsap";
import {
  motionDistances,
  motionDurations,
  prefersReducedMotion,
} from "../lib/animations";
import { useLanguage } from "../context/LanguageProvider";

const heroVideo =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_031045_0e1165dd-ab48-46e3-ad3d-5fe77f217647.mp4";

export function Hero() {
  const { t, language } = useLanguage();

  const headingLines = useMemo(
    () => [t("hero.titleLineOne"), t("hero.titleLineTwo"), t("hero.titleLineThree")],
    [t],
  );

  const heroBadges = useMemo(() => [t("hero.badgeOne"), t("hero.badgeTwo")], [t]);

  const heroStats = useMemo(
    () => [
      { label: t("hero.statOneLabel"), value: t("hero.statOneNumber") },
      { label: t("hero.statTwoLabel"), value: t("hero.statTwoNumber") },
      { label: t("hero.statThreeLabel"), value: t("hero.statThreeNumber") },
    ],
    [t],
  );
  const heroRef = useRef<HTMLElement | null>(null);
  const guideRef = useRef<HTMLDivElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLVideoElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const badgesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = heroRef.current;

    if (!root) {
      return;
    }

    registerGsapPlugins();
    const reducedMotion = prefersReducedMotion();
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const headingWords = gsap.utils.toArray<HTMLElement>("[data-hero-word]");
      const labels = gsap.utils.toArray<HTMLElement>("[data-hero-label]");
      const guideLines = gsap.utils.toArray<HTMLElement>("[data-hero-guide]");

      gsap.set(guideLines, {
        opacity: 0,
        scale: 0.96,
      });

      gsap.set(headingWords, {
        opacity: 0,
        y: reducedMotion ? 0 : motionDistances.xl,
      });

      gsap.set(labels, {
        opacity: 0,
        y: reducedMotion ? 0 : motionDistances.sm,
      });

      gsap.set(statsRef.current, {
        opacity: 0,
        y: reducedMotion ? 0 : motionDistances.md,
      });

      gsap.set(mediaWrapRef.current, {
        opacity: 0,
        y: reducedMotion ? 0 : motionDistances.md,
        transformOrigin: "center center",
      });

      gsap.set(mediaRef.current, {
        scale: 1,
        transformOrigin: "center center",
        force3D: true,
      });

      const intro = gsap.timeline({
        defaults: {
          duration: reducedMotion ? motionDurations.instant : motionDurations.hero,
          ease: "power4.out",
        },
      });

      intro.to(guideLines, {
        opacity: 0.5,
        scale: 1,
        stagger: reducedMotion ? 0 : 0.06,
      });

      intro.to(
        headingWords,
        {
          opacity: 1,
          y: 0,
          stagger: reducedMotion ? 0 : 0.09,
        },
        reducedMotion ? "-=0.01" : "-=0.56",
      );

      intro.to(
        labels,
        {
          opacity: 1,
          y: 0,
          duration: reducedMotion ? motionDurations.instant : motionDurations.slow,
          stagger: reducedMotion ? 0 : 0.04,
        },
        reducedMotion ? "-=0.01" : "-=0.54",
      );

      intro.to(
        mediaWrapRef.current,
        {
          opacity: 1,
          y: 0,
        },
        reducedMotion ? "-=0.01" : "-=0.48",
      );

      intro.to(
        statsRef.current,
        {
          opacity: 1,
          y: 0,
          duration: reducedMotion ? motionDurations.instant : motionDurations.slow,
        },
        reducedMotion ? "-=0.01" : "-=0.44",
      );

      const isAr = language === "ar";

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=180%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          mediaWrapRef.current,
          {
            width: isAr ? "58vw" : "34vw",
            height: isAr ? "44vh" : "42vh",
            borderRadius: "28px",
          },
          {
            width: "100vw",
            height: "100vh",
            borderRadius: "0px",
            ease: "none",
          },
          0,
        );

        tl.to(mediaRef.current, { scale: 1.08, ease: "none" }, 0);
        tl.to(headingRef.current, { y: -160, opacity: 0, ease: "none" }, 0);
        tl.to(labels, { y: -80, opacity: 0, ease: "none", stagger: 0.02 }, 0);
        tl.to(statsRef.current, { y: 80, opacity: 0, ease: "none" }, 0.1);
        tl.to(guideRef.current, { scale: 1.3, opacity: 0, ease: "none" }, 0);
      });

      mm.add("(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=120%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          mediaWrapRef.current,
          {
            width: "62vw",
            height: "38vh",
            borderRadius: "24px",
          },
          {
            width: "100vw",
            height: "100vh",
            borderRadius: "0px",
            ease: "none",
          },
          0,
        );

        tl.to(mediaRef.current, { scale: 1.05, ease: "none" }, 0);
        tl.to(headingRef.current, { y: -100, opacity: 0, ease: "none" }, 0);
        tl.to(labels, { y: -50, opacity: 0, ease: "none" }, 0);
        tl.to(statsRef.current, { y: 60, opacity: 0, ease: "none" }, 0.1);
        tl.to(guideRef.current, { scale: 1.2, opacity: 0, ease: "none" }, 0);
      });

      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "+=80%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          mediaWrapRef.current,
          {
            width: "86vw",
            height: "34vh",
            borderRadius: "20px",
          },
          {
            width: "100vw",
            height: "75vh",
            borderRadius: "0px",
            ease: "none",
          },
          0,
        );

        tl.to(mediaRef.current, { scale: 1.03, ease: "none" }, 0);
        tl.to(headingRef.current, { y: -40, opacity: 0, ease: "none" }, 0);
        tl.to(statsRef.current, { y: 40, opacity: 0, ease: "none" }, 0.1);
      });
    }, root);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        ref={guideRef}
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      >
        <div
          data-hero-guide
          className="absolute h-[22rem] w-[22rem] rounded-full border border-white/10 md:h-[34rem] md:w-[34rem]"
        />
        <div
          data-hero-guide
          className="absolute h-[30rem] w-[30rem] rounded-full border border-white/8 md:h-[46rem] md:w-[46rem]"
        />
        <div
          data-hero-guide
          className="absolute h-[38rem] w-[38rem] rounded-full border border-white/6 md:h-[60rem] md:w-[60rem]"
        />
      </div>

      <div
        ref={badgesRef}
        className="pointer-events-none absolute left-1/2 top-[12vh] z-30 flex -translate-x-1/2 gap-3 md:inset-0 md:left-auto md:right-auto md:top-auto md:translate-x-0"
      >
        <span
          data-hero-label
          className={`inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-sm text-white shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md md:absolute md:left-[8vw] md:top-[18vh] md:px-6 md:py-3 md:text-xl ${
            language === "ar"
              ? "font-arabic font-semibold tracking-normal"
              : "font-bebas uppercase tracking-[0.12em]"
          }`}
        >
          {heroBadges[0]}
        </span>
        <span
          data-hero-label
          className={`inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.08] px-4 py-2 text-sm text-white shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md md:absolute md:right-[8vw] md:top-[18vh] md:px-6 md:py-3 md:text-xl ${
            language === "ar"
              ? "font-arabic font-semibold tracking-normal"
              : "font-bebas uppercase tracking-[0.12em]"
          }`}
        >
          {heroBadges[1]}
        </span>
      </div>

      <h1
        ref={headingRef}
        className={
          language === "ar"
            ? "pointer-events-none absolute left-1/2 top-[26%] z-10 w-full max-w-[900px] -translate-x-1/2 -translate-y-1/2 px-6 text-center font-arabic text-[clamp(2.4rem,10vw,5.5rem)] font-black leading-[1.05] tracking-[-0.04em] md:text-[clamp(3.2rem,8vw,8rem)]"
            : "hero-title pointer-events-none absolute left-1/2 top-[24%] z-10 -translate-x-1/2 -translate-y-1/2 px-4 sm:top-[26%] md:top-[29%] lg:top-[28%]"
        }
      >
        {language === "ar" ? (
          <>
            <span data-hero-word className="block will-change-transform">
              {headingLines[0]}
            </span>
            <span data-hero-word className="block will-change-transform">
              {headingLines[1]}
            </span>
          </>
        ) : (
          headingLines.map((line) => (
            <span
              key={line}
              data-hero-word
              className="block will-change-transform"
            >
              {line}
            </span>
          ))
        )}
      </h1>

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 flex w-full max-w-[46rem] -translate-x-1/2 translate-y-[8.5rem] flex-col items-center px-6 text-center md:translate-y-[10rem]">
        <div
          data-hero-label
          className={`mt-7 max-w-[42rem] text-balance px-3 text-[0.98rem] leading-7 text-mist md:mt-9 md:text-[1.08rem] md:leading-8 ${
            language === "ar" ? "font-arabic font-medium tracking-normal" : ""
          }`}
        >
          {t("hero.description")}
        </div>

        <div
          data-hero-label
          className="mt-8 flex flex-wrap items-center justify-center gap-3 md:gap-4"
        >
          <a href="#work" className="cta-primary">
            {t("hero.primaryCta")} <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#framework" className="cta-secondary">
            {t("hero.secondaryCta")}
          </a>
        </div>
      </div>

      <div
        ref={mediaWrapRef}
        className={`relative z-20 mt-[18rem] overflow-hidden rounded-[20px] md:mt-[24rem] md:rounded-[24px] lg:mt-[28rem] lg:rounded-[28px] ${
          language === "ar"
            ? "h-[36vh] w-[68vw] md:h-[44vh] md:w-[58vw]"
            : "h-[34vh] w-[86vw] md:h-[42vh] md:w-[34vw]"
        }`}
      >
        <video
          ref={mediaRef}
          src={heroVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full scale-100 object-cover transform-gpu will-change-transform"
          onLoadedMetadata={() => ScrollTrigger.refresh()}
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),transparent_26%,transparent_70%,rgba(0,0,0,0.36))]" />
      </div>

      <div
        ref={statsRef}
        className="pointer-events-none absolute inset-x-0 bottom-8 z-40 px-6 md:bottom-10"
      >
        <div className="mx-auto flex max-w-[72rem] flex-col gap-4 md:flex-row">
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="frame flex-1 bg-white/[0.02] px-5 py-5 text-center md:px-6"
            >
              <p className={`font-bebas text-[2rem] font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-[2.4rem] ${
                  language === "ar" ? "font-arabic font-bold tracking-normal normal-case" : ""
                }`}>
                {stat.value}
              </p>
              <p className={`mt-2 text-xs text-mist ${
                  language === "ar"
                    ? "font-arabic font-semibold tracking-normal normal-case"
                    : "uppercase tracking-[0.24em]"
                }`}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
