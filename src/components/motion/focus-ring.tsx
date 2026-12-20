import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { SPRING } from "./presets";

const PAD = 4;
type Box = { w: number; h: number; radius: string };

/**
 * One focus indicator for the whole site. It glides from one keyboard-focused
 * element to the next (Tab) instead of jumping, and follows the element while
 * the page scrolls. Shown only for :focus-visible, so mouse clicks don't show it.
 * Only transform moves; the size is set per element.
 */
export function FocusRing() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const [box, setBox] = useState<Box | null>(null);
  const [visible, setVisible] = useState(false);
  const shownRef = useRef(false);

  useEffect(() => {
    function place(el: HTMLElement, sizeToo: boolean, glide: boolean) {
      const r = el.getBoundingClientRect();
      const tx = r.left - PAD;
      const ty = r.top - PAD;
      if (glide && shownRef.current && !reduce) {
        animate(x, tx, SPRING);
        animate(y, ty, SPRING);
      } else {
        x.set(tx);
        y.set(ty);
      }
      if (sizeToo) {
        setBox({
          w: r.width + PAD * 2,
          h: r.height + PAD * 2,
          radius: getComputedStyle(el).borderRadius,
        });
      }
    }

    function onFocusIn(e: FocusEvent) {
      const el = e.target;
      if (!(el instanceof HTMLElement) || !el.matches(":focus-visible")) {
        shownRef.current = false;
        setVisible(false);
        return;
      }
      place(el, true, true);
      shownRef.current = true;
      setVisible(true);
    }

    function onFocusOut() {
      setVisible(false);
    }

    function follow() {
      const el = document.activeElement;
      if (el instanceof HTMLElement && el.matches(":focus-visible")) place(el, false, false);
    }

    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    window.addEventListener("scroll", follow, { passive: true });
    window.addEventListener("resize", follow);
    return () => {
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("scroll", follow);
      window.removeEventListener("resize", follow);
    };
  }, [x, y, reduce]);

  if (!box) return null;
  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.18 }}
      style={{ x, y, width: box.w, height: box.h, borderRadius: box.radius }}
      className="pointer-events-none fixed top-0 left-0 z-[70] border-2 border-brand-500 shadow-[0_0_0_4px_rgba(20,184,166,0.2)]"
    />
  );
}
