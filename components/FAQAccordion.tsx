"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Reveal } from "./Reveal";
import { StaggerContainer } from "./StaggerContainer";
import { motionDurations, revealEase, revealEaseCss } from "../lib/animations";

type Item = {
  question: string;
  answer: string;
};

export function FAQAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number>(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <StaggerContainer
      className="divide-y divide-white/10 rounded-[2rem] border border-line bg-panel/70"
      stagger={0.08}
    >
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-trigger-${index}`;

        return (
          <Reveal
            key={item.question}
            className="px-5 py-5 md:px-8"
            viewport={false}
            duration={0.7}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : index)}
              className="flex w-full items-start justify-between gap-4 text-left transition-premium-fast md:gap-6"
              aria-expanded={isOpen}
              aria-controls={panelId}
              id={buttonId}
            >
              <span
                className="font-bebas text-[1.25rem] font-normal uppercase leading-[0.9] tracking-[-0.02em] text-ink transition-premium-fast md:text-[2.1rem]"
                style={{ transitionTimingFunction: revealEaseCss }}
              >
                {item.question}
              </span>
              <span className="relative mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center text-mist">
                <motion.span
                  className="absolute h-px w-4 bg-current"
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{
                    duration: prefersReducedMotion
                      ? motionDurations.instant
                      : motionDurations.fast,
                    ease: revealEase,
                  }}
                />
                <motion.span
                  className="absolute h-4 w-px bg-current"
                  animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                  transition={{
                    duration: prefersReducedMotion
                      ? motionDurations.instant
                      : motionDurations.fast,
                    ease: revealEase,
                  }}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="content"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{
                    duration: prefersReducedMotion
                      ? motionDurations.instant
                      : motionDurations.base,
                    ease: revealEase,
                  }}
                  className="overflow-hidden"
                >
                  <motion.div
                    initial={{ y: prefersReducedMotion ? 0 : 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: prefersReducedMotion ? 0 : 6, opacity: 0 }}
                    transition={{
                      duration: prefersReducedMotion
                        ? motionDurations.instant
                        : motionDurations.fast,
                      ease: revealEase,
                    }}
                    className="mt-4 max-w-2xl"
                  >
                    <p className="copy-muted">{item.answer}</p>
                  </motion.div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </Reveal>
        );
      })}
    </StaggerContainer>
  );
}
