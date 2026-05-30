"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  createRevealVariants,
  motionDistances,
  motionDurations,
  revealEase,
  revealViewport,
  resolveMotionDuration,
} from "../lib/animations";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  viewport?: boolean;
  duration?: number;
  distance?: number;
  scaleFrom?: number;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  viewport = true,
  duration = motionDurations.slow,
  distance = motionDistances.lg,
  scaleFrom = 1,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={createRevealVariants(
        distance,
        duration,
        scaleFrom,
        prefersReducedMotion,
      )}
      initial={viewport ? "hidden" : undefined}
      whileInView={viewport ? "visible" : undefined}
      viewport={viewport ? revealViewport : undefined}
      transition={{
        duration: resolveMotionDuration(prefersReducedMotion, duration),
        ease: revealEase,
        delay: prefersReducedMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}
