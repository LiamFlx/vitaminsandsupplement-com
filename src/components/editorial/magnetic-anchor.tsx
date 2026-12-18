import { useRef, type AnchorHTMLAttributes, type PointerEvent } from "react";

/**
 * Anchor that leans slightly toward the pointer (mouse only). Pure CSS
 * transform, spring easing from .magnetic in styles.css. Reduced-motion and
 * touch pointers get a plain link.
 */
export function MagneticAnchor({
  strength = 0.22,
  className = "",
  onPointerMove,
  onPointerLeave,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { strength?: number }) {
  const ref = useRef<HTMLAnchorElement>(null);

  function handleMove(e: PointerEvent<HTMLAnchorElement>) {
    onPointerMove?.(e);
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }

  function handleLeave(e: PointerEvent<HTMLAnchorElement>) {
    onPointerLeave?.(e);
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <a
      {...props}
      ref={ref}
      className={`magnetic ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    />
  );
}
