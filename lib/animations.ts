import type { Variants } from "framer-motion";

export const revealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const revealEaseCss = "cubic-bezier(0.22, 1, 0.36, 1)";

export const motionDurations = {
  instant: 0.01,
  fast: 0.32,
  base: 0.46,
  slow: 0.62,
  hero: 0.84,
  leisurely: 1.05,
} as const;

export const motionDistances = {
  xs: 16,
  sm: 24,
  md: 40,
  lg: 56,
  xl: 72,
} as const;

export const revealViewport = {
  once: true,
  amount: 0.18,
} as const;

export function resolveMotionDuration(
  prefersReducedMotion: boolean | null,
  duration: number,
  fallback = motionDurations.instant,
) {
  return prefersReducedMotion ? fallback : duration;
}

export function resolveMotionDistance(
  prefersReducedMotion: boolean | null,
  distance: number,
) {
  return prefersReducedMotion ? 0 : distance;
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function createRevealVariants(
  distance: number = motionDistances.lg,
  duration: number = motionDurations.slow,
  scaleFrom = 1,
  prefersReducedMotion: boolean | null = false,
): Variants {
  const resolvedDistance = resolveMotionDistance(prefersReducedMotion, distance);
  const resolvedDuration = resolveMotionDuration(prefersReducedMotion, duration);

  return {
    hidden: {
      opacity: 0,
      y: resolvedDistance,
      scale: scaleFrom,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: resolvedDuration,
        ease: revealEase,
      },
    },
  };
}

export const revealVariants = createRevealVariants();

export function createScaleRevealVariants(
  duration: number = motionDurations.slow,
  prefersReducedMotion: boolean | null = false,
): Variants {
  const resolvedDuration = resolveMotionDuration(prefersReducedMotion, duration);

  return {
    hidden: {
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.96,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: resolvedDuration,
        ease: revealEase,
      },
    },
  };
}

export const scaleRevealVariants = createScaleRevealVariants();

export function createStaggerContainerVariants(
  staggerChildren = 0.1,
  delayChildren = 0.03,
  prefersReducedMotion: boolean | null = false,
): Variants {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : staggerChildren,
        delayChildren: prefersReducedMotion ? 0 : delayChildren,
      },
    },
  };
}

export const staggerContainerVariants = createStaggerContainerVariants();
