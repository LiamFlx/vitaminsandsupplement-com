import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const PARTS = /^([^\d]*)(\d+(?:\.\d+)?)(.*)$/;

/**
 * Rolls a formatted metric ("46", "40K+", "$4.40") up from zero once it
 * scrolls into view. The final value is server-rendered, so it is readable
 * before hydration and for crawlers; the roll only changes the DOM text.
 * Reduced motion keeps the final value.
 */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    const parts = value.match(PARTS);
    if (!inView || !node || !parts || reduce) return;
    const [, prefix, num, suffix] = parts;
    const decimals = num.includes(".") ? (num.split(".")[1]?.length ?? 0) : 0;
    const controls = animate(0, Number(num), {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        node.textContent = `${prefix}${v.toFixed(decimals)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
    </span>
  );
}
