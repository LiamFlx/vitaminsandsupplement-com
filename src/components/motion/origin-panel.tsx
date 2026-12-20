import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { SPRING } from "./presets";

/**
 * Modal panel that scales and fades outward from the element that opened it.
 * `origin` is the trigger's centre in viewport coordinates. The panel's
 * transform-origin is set from it, so the motion starts at the trigger. Give
 * it to the panel as a child of a fixed, full-screen backdrop.
 */
export function OriginPanel({
  origin,
  className = "",
  children,
}: {
  origin: { x: number; y: number } | null;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transformOrigin, setTransformOrigin] = useState("50% 50%");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !origin) return;
    // offsetLeft/Top ignore transforms, and the fixed backdrop sits at the viewport origin.
    setTransformOrigin(`${origin.x - el.offsetLeft}px ${origin.y - el.offsetTop}px`);
  }, [origin]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.82 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={SPRING}
      style={{ transformOrigin }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
