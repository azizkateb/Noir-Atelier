"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollTrigger, gsap, registerGsapPlugins } from "../lib/gsap";
import { prefersReducedMotion } from "../lib/animations";
import { useLanguage } from "../context/LanguageProvider";

export type SkillInlineItem = {
  first: string;
  second: string;
  media: string | StaticImageData;
  label: string;
  description: string;
};

type SkillsInlineRevealProps = {
  skills: SkillInlineItem[];
  className?: string;
};

export function SkillsInlineReveal({
  skills,
  className = "",
}: SkillsInlineRevealProps) {
  const { language } = useLanguage();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [scrollActiveIndex, setScrollActiveIndex] = useState<number | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillInlineItem | null>(null);

  const handleClose = useCallback(() => setSelectedSkill(null), []);

  useEffect(() => {
    if (!selectedSkill) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") handleClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedSkill, handleClose]);

  useEffect(() => {
    if (!rootRef.current) {
      return;
    }

    registerGsapPlugins();

    if (prefersReducedMotion()) {
      setScrollActiveIndex(0);
      return;
    }

    const root = rootRef.current;

    const ctx = gsap.context(() => {
      const items = itemRefs.current.filter(
        (item): item is HTMLButtonElement => Boolean(item),
      );

      const setActiveItem = (index: number | null) => {
        setScrollActiveIndex(index);

        items.forEach((item, itemIndex) => {
          item.classList.toggle("is-active", itemIndex === index);
        });
      };

      setActiveItem(0);

      items.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 40%",
          invalidateOnRefresh: true,
          onEnter: () => setActiveItem(index),
          onEnterBack: () => setActiveItem(index),
          onLeave: () => setActiveItem(null),
          onLeaveBack: () => setActiveItem(null),
        });
      });
    }, root);

    return () => ctx.revert();
  }, [skills.length, className]);

  const activeIndex = hoveredIndex ?? focusedIndex ?? scrollActiveIndex;
  const hasActiveItem = activeIndex !== null;

  return (
    <>
          <div
            ref={rootRef}
            className={[
              "relative mx-auto w-full max-w-5xl overflow-x-clip rounded-[32px] border border-white/10 bg-white/[0.03] px-6 py-10 shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur md:px-10 md:py-14",
              className,
            ].join(" ")}
          >
            <div className="flex w-full flex-col items-center gap-6 md:gap-10">
          {skills.map((skill, index) => {
            const isActive = activeIndex === index;
            const isDimmed = hasActiveItem && !isActive;

            return (
              <button
                key={skill.label}
                ref={(node) => {
                  itemRefs.current[index] = node;
                }}
                type="button"
                aria-label={`Open ${skill.label} description`}
                onClick={() => setSelectedSkill(skill)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(null)}
                className={[
                  "skill-item group relative inline-flex max-w-full cursor-pointer items-center justify-center overflow-hidden px-1 py-2 text-center outline-none",
                  "text-[clamp(3rem,7vw,7rem)] font-normal leading-[0.85] tracking-[-0.02em]",
                  "transition-[transform,opacity,color] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
                  "motion-reduce:transition-none motion-reduce:transform-none",
                  "focus-visible:ring-2 focus-visible:ring-white/75 focus-visible:ring-offset-4 focus-visible:ring-offset-neutral-950",
                  isActive ? "is-active" : "",
                  isActive ? "scale-[1.015] text-white" : "text-white/45",
                  isDimmed ? "opacity-30" : "opacity-100",
                ].join(" ")}
              >
                <span
                  className={[
                    "shrink-0 whitespace-nowrap",
                    "transition-[color,opacity,transform] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
                    "motion-reduce:transition-none",
                    isActive ? "text-white opacity-100" : "text-white/45 opacity-100",
                  ].join(" ")}
                >
                  {skill.first}
                </span>

                <span
                  aria-hidden="true"
                  className={[
                    "relative block shrink-0 overflow-hidden rounded-[18px]",
                    "transition-[width,opacity,margin,transform,color] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
                    "motion-reduce:transition-none motion-reduce:mx-0",
                    isActive
                      ? "mx-3 h-[52px] w-[88px] scale-100 opacity-100 md:mx-5 md:h-[72px] md:w-[120px]"
                      : "mx-0 h-[52px] w-0 scale-[0.85] opacity-0 md:h-[72px]",
                  ].join(" ")}
                >
                  <Image
                    src={skill.media}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 768px) 88px, 120px"
                    className="pointer-events-none object-cover"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(0,0,0,0.18))]" />
                </span>

                <span
                  className={[
                    "shrink-0 whitespace-nowrap",
                    "transition-[color,opacity,transform] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]",
                    "motion-reduce:transition-none",
                    isActive ? "text-white opacity-100" : "text-white/45 opacity-100",
                  ].join(" ")}
                >
                  {skill.second}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="skill-modal-title"
              className="relative w-full max-w-md rounded-[28px] border border-white/10 bg-[#151515] p-6 text-white shadow-2xl"
              initial={{ opacity: 0, scale: 0.75, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{
                type: "spring",
                stiffness: 420,
                damping: 24,
                mass: 0.8,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleClose}
                className="absolute right-4 top-4 rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-widest text-white/60 transition-colors hover:text-white"
              >
                Close
              </button>

              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-white/40">
                Core Skill
              </p>

              <h3
                id="skill-modal-title"
                className={`${
                  language === "ar"
                    ? "font-arabic text-3xl font-bold leading-[1.05] tracking-normal normal-case md:text-4xl"
                    : "font-bebas text-5xl uppercase leading-none tracking-[-0.02em]"
                }`}
              >
                {selectedSkill.label}
              </h3>

              <p className="mt-5 text-sm leading-relaxed text-white/65">
                {selectedSkill.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
