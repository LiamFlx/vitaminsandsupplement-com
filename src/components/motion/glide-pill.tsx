import { motion } from "motion/react";
import { useSpringTransition } from "./presets";

/**
 * Active-state background that glides between items. Render it only inside
 * the active item (which must be `relative`); the shared layoutId makes
 * motion animate its position and size from the previous item to this one.
 * The label must sit in a `relative` span above it.
 */
export function GlidePill({ layoutId, className = "" }: { layoutId: string; className?: string }) {
  const transition = useSpringTransition();
  return (
    <motion.span
      aria-hidden="true"
      layoutId={layoutId}
      transition={transition}
      className={`absolute inset-0 rounded-full ${className}`}
    />
  );
}
