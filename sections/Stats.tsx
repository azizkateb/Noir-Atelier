"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsapPlugins } from "../lib/gsap";
import { stats } from "../data/stats";
import {
  motionDistances,
  motionDurations,
  prefersReducedMotion,
} from "../lib/animations";
import { useLanguage } from "../context/LanguageProvider";

export function Stats() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    registerGsapPlugins();
    const reducedMotion = prefersReducedMotion();

    const context = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>("[data-stat-row]");

      rows.forEach((row) => {
        const progress = row.querySelector<HTMLElement>("[data-stat-progress]");
        const number = row.querySelector<HTMLElement>("[data-stat-number]");

        if (progress) {
          gsap.set(progress, {
            width: "0%",
          });
        }

        if (number) {
          number.textContent = row.dataset.padTo
            ? "0".repeat(Number(row.dataset.padTo))
            : "0";
        }
      });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      rows.forEach((row, index) => {
        const progress = row.querySelector<HTMLElement>("[data-stat-progress]");
        const number = row.querySelector<HTMLElement>("[data-stat-number]");
        const target = Number(row.dataset.target ?? 0);
        const progressTarget = Number(row.dataset.progress ?? 0);
        const padTo = Number(row.dataset.padTo ?? 0);
        const counter = { value: 0 };

        timeline.fromTo(
          row,
          {
            opacity: 0,
            y: reducedMotion ? 0 : motionDistances.md,
          },
          {
            opacity: 1,
            y: 0,
            duration: reducedMotion ? motionDurations.instant : motionDurations.slow,
            ease: "power3.out",
          },
          index * 0.15,
        );

        if (progress) {
          timeline.to(
            progress,
            {
              width: `${progressTarget}%`,
              duration: reducedMotion
                ? motionDurations.instant
                : motionDurations.leisurely,
              ease: "power3.out",
            },
            index * 0.15,
          );
        }

        if (number) {
          timeline.to(
            counter,
            {
              value: target,
              duration: reducedMotion
                ? motionDurations.instant
                : motionDurations.leisurely,
              ease: "power3.out",
              snap: { value: 1 },
              onUpdate: () => {
                const nextValue = Math.round(counter.value);
                number.textContent = padTo
                  ? String(nextValue).padStart(padTo, "0")
                  : String(nextValue);
              },
            },
            index * 0.15,
          );
        }
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} className="section-space pt-0">
      <div className="site-shell">
        <div className="frame divide-y divide-white/10 overflow-hidden">
          {stats.map((item) => (
            <div
              key={item.label}
              data-stat-row
              data-target={item.value}
              data-progress={item.progress}
              data-pad-to={item.padTo ?? 0}
              className="grid gap-5 px-6 py-7 opacity-0 md:grid-cols-[1.2fr_.4fr] md:items-center md:px-8 md:py-8"
            >
              <div className="space-y-4">
                <p className="text-sm uppercase tracking-[0.22em] text-mist">
                  {item.label}
                </p>
                <div className="h-px w-full bg-white/10">
                  <div
                    data-stat-progress
                    className="h-px w-0 bg-white"
                  />
                </div>
              </div>

              <div className="justify-self-start md:justify-self-end">
                <p className="font-bebas text-5xl font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink md:text-6xl">
                  <span data-stat-number>0</span>
                  <span>{item.suffix}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
