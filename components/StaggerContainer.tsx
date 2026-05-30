"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  createStaggerContainerVariants,
  motionDurations,
  revealViewport,
} from "../lib/animations";

type StaggerContainerProps = {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
};

export function StaggerContainer({
  children,
  className = "",
  stagger = 0.12,
  delayChildren = 0.04,
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={createStaggerContainerVariants(
        stagger,
        delayChildren,
        prefersReducedMotion,
      )}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={{
        duration: prefersReducedMotion ? motionDurations.instant : undefined,
      }}
    >
      {children}
    </motion.div>
  );
}
