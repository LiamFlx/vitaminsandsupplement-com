import { motion } from "motion/react";
import { useSpringTransition, SPRING } from "./presets";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Odometer-style counter: each digit is a column that rolls vertically to its
 * new value on a spring. Columns are keyed from the right, so a digit keeps its
 * column when the number grows. Pair with tabular-nums (set here).
 */
export function RollingNumber({ value, className = "" }: { value: number; className?: string }) {
  const digits = String(value).split("");
  return (
    <span className={`inline-flex tabular-nums ${className}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex">
        {digits.map((d, i) => (
          <Column key={digits.length - i} digit={Number(d)} />
        ))}
      </span>
    </span>
  );
}

function Column({ digit }: { digit: number }) {
  const transition = useSpringTransition(SPRING);
  return (
    <span className="relative inline-block h-[1em] overflow-hidden leading-none">
      <motion.span
        className="flex flex-col"
        initial={false}
        animate={{ y: `${-digit * 10}%` }}
        transition={transition}
      >
        {DIGITS.map((n) => (
          <span key={n} className="block h-[1em]">
            {n}
          </span>
        ))}
      </motion.span>
    </span>
  );
}
