import { useReducedMotion, type Transition } from "motion/react";

/** Snappy, weighted spring for controls and hover responses (under ~350ms settle). */
export const SPRING: Transition = { type: "spring", stiffness: 450, damping: 32, mass: 0.8 };

/** Softer spring for large surfaces that should feel heavier (tilt, magnetic pull). */
export const SPRING_SOFT: Transition = { type: "spring", stiffness: 260, damping: 26, mass: 0.9 };

const INSTANT: Transition = { duration: 0 };

/**
 * Returns the spring when motion is allowed, or an instant transition under
 * prefers-reduced-motion. Layout-driven effects still land in their final
 * position; they just stop travelling.
 */
export function useSpringTransition(base: Transition = SPRING): Transition {
  return useReducedMotion() ? INSTANT : base;
}

/**
 * Entrance for grid items: a fade and rise staggered by index (35ms apart, capped),
 * with layout moves undelayed so the rest of the grid reflows at once.
 */
export function staggerEnter(index: number): Transition {
  const delay = Math.min(index, 11) * 0.035;
  return {
    layout: SPRING,
    opacity: { duration: 0.32, delay },
    y: { ...SPRING, delay },
  };
}
