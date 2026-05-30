"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  createScaleRevealVariants,
  motionDurations,
  revealEase,
  revealViewport,
  resolveMotionDuration,
} from "../lib/animations";

type ScaleRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  viewport?: boolean;
  duration?: number;
};

export function ScaleReveal({
  children,
  className = "",
  delay = 0,
  viewport = true,
  duration = motionDurations.slow,
}: ScaleRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={createScaleRevealVariants(duration, prefersReducedMotion)}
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
