"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  createStaggerContainerVariants,
  motionDurations,
  revealEase,
  revealViewport,
  resolveMotionDuration,
} from "../lib/animations";

type WordRevealProps = {
  text: string;
  className?: string;
  wordClassName?: string;
};

export function WordReveal({
  text,
  className = "",
  wordClassName = "",
}: WordRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(" ").filter(Boolean);

  return (
    <motion.div
      className={className}
      variants={createStaggerContainerVariants(0.08, 0.02, prefersReducedMotion)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className={`inline-block will-change-transform ${wordClassName}`.trim()}
          variants={{
            hidden: {
              opacity: 0,
              y: prefersReducedMotion ? 0 : 60,
              scale: prefersReducedMotion ? 1 : 0.96,
            },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: {
                duration: resolveMotionDuration(
                  prefersReducedMotion,
                  motionDurations.slow,
                ),
                ease: revealEase,
              },
            },
          }}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </motion.div>
  );
}
