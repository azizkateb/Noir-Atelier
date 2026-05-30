"use client";

import { createElement, type ElementType, useEffect, useRef } from "react";
import { registerGsapPlugins, gsap } from "../lib/gsap";
import {
  motionDurations,
  prefersReducedMotion as userPrefersReducedMotion,
} from "../lib/animations";

type SplitTextRevealProps = {
  text: string;
  as?: ElementType;
  className?: string;
  type?: "lines" | "words";
};

export function SplitTextReveal({
  text,
  as,
  className = "",
  type = "words",
}: SplitTextRevealProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const Tag = (as ?? "h2") as ElementType;

  useEffect(() => {
    const element = rootRef.current;

    if (!element) {
      return;
    }

    registerGsapPlugins();

    let isActive = true;
    const reducedMotion = userPrefersReducedMotion();
    let splitInstance:
      | { words?: HTMLElement[]; lines?: HTMLElement[]; revert: () => void }
      | null = null;
    let context: ReturnType<typeof gsap.context> | undefined;

    const setup = async () => {
      const { default: SplitType } = await import("split-type");

      if (!isActive) {
        return;
      }

      splitInstance = new SplitType(element, {
        types: type,
        tagName: "span",
      }) as unknown as { words?: HTMLElement[]; lines?: HTMLElement[]; revert: () => void };

      const targets = type === "lines" ? splitInstance.lines ?? [] : splitInstance.words ?? [];

      targets.forEach((target) => {
        target.style.display = "inline-block";
        target.style.willChange = "transform, opacity";
      });

      context = gsap.context(() => {
        gsap.fromTo(
          targets,
          { yPercent: reducedMotion ? 0 : 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: reducedMotion
              ? motionDurations.instant
              : motionDurations.hero,
            ease: "power4.out",
            stagger: reducedMotion ? 0 : type === "lines" ? 0.12 : 0.05,
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      }, element);
    };

    setup();

    return () => {
      isActive = false;
      context?.revert();
      splitInstance?.revert();
    };
  }, [text, type]);

  return createElement(Tag, {
    ref: rootRef,
    className,
    children: text,
  });
}
