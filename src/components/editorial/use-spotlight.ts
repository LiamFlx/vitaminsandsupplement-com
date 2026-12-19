import type { PointerEvent } from "react";

/**
 * Pointer-follow light for cards. Spread the result onto any element that also has
 * the `spotlight` class. It writes the pointer position into CSS variables, so the
 * glow moves with the cursor without re-rendering. Mouse only; touch and reduced
 * motion are handled in styles.css.
 */
export function useSpotlight() {
  return {
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (e.pointerType !== "mouse") return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--spot-x", `${e.clientX - r.left}px`);
      el.style.setProperty("--spot-y", `${e.clientY - r.top}px`);
    },
  };
}
