import { motion, useAnimate, useReducedMotion } from "motion/react";
import { SPRING } from "./presets";

/**
 * On/off switch whose knob squashes as it travels: it stretches in the
 * direction of motion, then settles with a spring. Reduced motion keeps the
 * knob sliding without the squash.
 */
export function SquashSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  const [scope, animateKnob] = useAnimate<HTMLSpanElement>();
  const reduce = useReducedMotion();

  function toggle() {
    onChange(!checked);
    if (!reduce) {
      animateKnob(scope.current, { scaleX: [1.35, 1], scaleY: [0.8, 1] }, SPRING);
    }
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={toggle}
      className="inline-flex min-h-12 items-center gap-3 rounded-full border border-neutral-200 bg-white py-2 pr-4 pl-3 text-sm font-semibold text-neutral-700"
    >
      <span
        className={`relative inline-flex h-7 w-12 items-center rounded-full p-[3px] transition-colors duration-200 ${
          checked ? "bg-brand-600" : "bg-neutral-300"
        }`}
        aria-hidden="true"
      >
        <motion.span
          animate={{ x: checked ? 20 : 0 }}
          transition={reduce ? { duration: 0 } : SPRING}
          className="block"
        >
          <span ref={scope} className="block size-[18px] rounded-full bg-white shadow-sm" />
        </motion.span>
      </span>
      {label}
    </button>
  );
}
