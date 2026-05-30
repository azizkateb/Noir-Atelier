"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger, gsap, registerGsapPlugins } from "../lib/gsap";
import {
  motionDistances,
  motionDurations,
  prefersReducedMotion,
} from "../lib/animations";
import { useLanguage } from "../context/LanguageProvider";

const featuredMediaVideo =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_115139_0fc6bd3d-3631-4d26-ab9b-28293887dcc9.mp4";

export function FeaturedMedia() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const textWrapRef = useRef<HTMLDivElement | null>(null);
  const mediaWrapRef = useRef<HTMLDivElement | null>(null);
  const mediaRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const root = sectionRef.current;

    if (!root) {
      return;
    }

    registerGsapPlugins();
    const reducedMotion = prefersReducedMotion();
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const eyebrow = root.querySelector<HTMLElement>("[data-featured-eyebrow]");
      const heading = root.querySelector<HTMLElement>("[data-featured-heading]");
      const copy = root.querySelector<HTMLElement>("[data-featured-copy]");

      gsap.set([eyebrow, heading, copy], {
        opacity: 0,
        y: reducedMotion ? 0 : motionDistances.md,
      });

      gsap.set(mediaWrapRef.current, {
        opacity: 0,
        y: reducedMotion ? 0 : motionDistances.lg,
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

      intro.to(eyebrow, { opacity: 1, y: 0 });
      intro.to(
        heading,
        { opacity: 1, y: 0, duration: reducedMotion ? motionDurations.instant : motionDurations.slow },
        reducedMotion ? "-=0.01" : "-=0.54",
      );
      intro.to(
        copy,
        { opacity: 1, y: 0, duration: reducedMotion ? motionDurations.instant : motionDurations.slow },
        reducedMotion ? "-=0.01" : "-=0.46",
      );
      intro.to(
        mediaWrapRef.current,
        { opacity: 1, y: 0 },
        reducedMotion ? "-=0.01" : "-=0.42",
      );

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=160%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          mediaWrapRef.current,
          {
            width: "70vw",
            height: "58vh",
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

        tl.to(mediaRef.current, { scale: 1.08, ease: "none" }, 0);
        tl.to(textWrapRef.current, { y: -140, opacity: 0, ease: "none" }, 0);
      });

      mm.add("(min-width: 768px) and (max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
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
            width: "76vw",
            height: "44vh",
            borderRadius: "20px",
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
        tl.to(textWrapRef.current, { y: -100, opacity: 0, ease: "none" }, 0);
      });

      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=70%",
            scrub: true,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          mediaWrapRef.current,
          {
            width: "88vw",
            height: "30vh",
            borderRadius: "18px",
          },
          {
            width: "100vw",
            height: "70vh",
            borderRadius: "0px",
            ease: "none",
          },
          0,
        );

        tl.to(mediaRef.current, { scale: 1.03, ease: "none" }, 0);
        tl.to(textWrapRef.current, { y: -60, opacity: 0, ease: "none" }, 0);
      });
    }, root);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        ref={textWrapRef}
        className="pointer-events-none absolute inset-x-0 top-[6vh] z-30 md:top-[12vh]"
      >
        <div className="site-shell flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-4">
            <span data-featured-eyebrow className="eyebrow">
              {t("featuredMedia.eyebrow")}
            </span>
            <h2
              data-featured-heading
              className="max-w-3xl font-bebas text-2xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-4xl lg:text-6xl"
            >
              {t("featuredMedia.heading")}
            </h2>
          </div>
          <p
            data-featured-copy
            className="copy-muted max-w-xl"
          >
            {t("featuredMedia.copy")}
          </p>
        </div>
      </div>

      <div
        ref={mediaWrapRef}
        className="relative z-20 h-[30vh] w-[88vw] overflow-hidden rounded-[18px] md:h-[44vh] md:w-[76vw] md:rounded-[20px] lg:h-[58vh] lg:w-[70vw] lg:rounded-[24px]"
      >
        <video
          ref={mediaRef}
          src={featuredMediaVideo}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover transform-gpu will-change-transform"
          onLoadedMetadata={() => ScrollTrigger.refresh()}
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),transparent_22%,transparent_72%,rgba(0,0,0,0.28))]" />
      </div>
    </section>
  );
}
