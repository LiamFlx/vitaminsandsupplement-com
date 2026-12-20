import { useRef, type AnchorHTMLAttributes, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { SPRING_SOFT } from "@/components/motion/presets";

/**
 * Anchor that is pulled toward the pointer (mouse only) and springs back on
 * leave. Position is driven by motion values, so the pull never triggers a
 * React render. Reduced motion and touch get a plain link.
 */
type DragKeys =
  | "onDrag"
  | "onDragStart"
  | "onDragEnd"
  | "onDragEnter"
  | "onDragLeave"
  | "onDragOver"
  | "onDrop"
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration";
type AnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, DragKeys>;

export function MagneticAnchor({
  strength = 0.22,
  className = "",
  onPointerMove,
  onPointerLeave,
  ...props
}: AnchorProps & { strength?: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, SPRING_SOFT);
  const sy = useSpring(y, SPRING_SOFT);

  function handleMove(e: PointerEvent<HTMLAnchorElement>) {
    onPointerMove?.(e);
    const el = ref.current;
    if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  }

  function handleLeave(e: PointerEvent<HTMLAnchorElement>) {
    onPointerLeave?.(e);
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      {...props}
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x: sx, y: sy }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    />
  );
}
