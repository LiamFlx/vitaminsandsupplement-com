import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useTilt } from "./use-tilt";

/**
 * Wraps a card in a cursor-tilt surface with a specular glare and a spring
 * lift. The wrapper owns the transform, so the card inside keeps its own
 * overflow, shadow and stagger animation. Stretches to fill its grid cell.
 */
export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const tilt = useTilt();
  return (
    <motion.div
      style={tilt.style}
      onPointerEnter={tilt.onPointerEnter}
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      className={`relative h-full ${className}`}
    >
      {children}
      <motion.div
        aria-hidden="true"
        style={tilt.glare}
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl mix-blend-soft-light"
      />
    </motion.div>
  );
}
