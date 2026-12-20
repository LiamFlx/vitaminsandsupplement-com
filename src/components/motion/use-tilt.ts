import type { PointerEvent } from "react";
import { useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { SPRING, SPRING_SOFT } from "./presets";

/**
 * Cursor-driven 3D tilt with a specular glare and a spring lift. Position
 * drives the angle; the spring's inertia gives the follow-through when the
 * pointer moves quickly. Mouse only: touch and reduced motion stay flat.
 *
 * Spread `style` on a `motion` element, and render `glare` as an absolutely
 * positioned overlay inside it. Attach the handlers to the same element.
 */
export function useTilt(maxDeg = 7) {
  const reduce = useReducedMotion();
  const rx = useSpring(0, SPRING_SOFT);
  const ry = useSpring(0, SPRING_SOFT);
  const lift = useSpring(0, SPRING);
  const glareOpacity = useSpring(0, SPRING);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.55), rgba(255,255,255,0) 60%)`;

  function onPointerEnter(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    lift.set(-5);
    glareOpacity.set(1);
  }

  function onPointerMove(e: PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * maxDeg);
    rx.set(-(py - 0.5) * 2 * maxDeg);
    gx.set(px * 100);
    gy.set(py * 100);
  }

  function onPointerLeave() {
    rx.set(0);
    ry.set(0);
    lift.set(0);
    glareOpacity.set(0);
    gx.set(50);
    gy.set(50);
  }

  return {
    /** Spread onto a motion element. */
    style: { rotateX: rx, rotateY: ry, y: lift, transformPerspective: 900 },
    /** Style for the glare overlay element. */
    glare: { background: glareBackground, opacity: glareOpacity },
    onPointerEnter,
    onPointerMove,
    onPointerLeave,
  };
}
