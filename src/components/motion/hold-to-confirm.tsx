import { useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { animate, motion, useMotionValue } from "motion/react";
import { SPRING } from "./presets";

const HOLD_MS = 900;

/**
 * Press-and-hold confirmation for destructive actions. A ring and a background
 * fill grow while the press is held. Releasing early springs the fill back to
 * zero; completing the hold runs `onConfirm`. Keyboard: hold Enter or Space.
 */
export function HoldToConfirm({
  onConfirm,
  children,
  className = "",
}: {
  onConfirm: () => void;
  children: ReactNode;
  className?: string;
}) {
  const progress = useMotionValue(0);
  const timer = useRef<number | null>(null);
  const running = useRef<ReturnType<typeof animate> | null>(null);

  function start() {
    if (timer.current !== null) return;
    running.current?.stop();
    running.current = animate(progress, 1, { duration: HOLD_MS / 1000, ease: "linear" });
    timer.current = window.setTimeout(() => {
      timer.current = null;
      progress.set(0);
      onConfirm();
    }, HOLD_MS);
  }

  function cancel() {
    if (timer.current === null) return;
    window.clearTimeout(timer.current);
    timer.current = null;
    running.current?.stop();
    running.current = animate(progress, 0, SPRING);
  }

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    if ((e.key === "Enter" || e.key === " ") && !e.repeat) start();
  }

  function onKeyUp(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === "Enter" || e.key === " ") cancel();
  }

  return (
    <button
      type="button"
      onPointerDown={(e: PointerEvent<HTMLButtonElement>) => {
        if (e.button === 0) start();
      }}
      onPointerUp={cancel}
      onPointerLeave={cancel}
      onPointerCancel={cancel}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      onBlur={cancel}
      className={`relative isolate inline-flex min-h-12 w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl border border-red-200 bg-white px-4 text-sm font-semibold text-red-700 select-none ${className}`}
    >
      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute inset-0 -z-10 origin-left bg-red-50"
      />
      <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" className="stroke-red-200" strokeWidth="2.5" />
        <motion.circle
          cx="12"
          cy="12"
          r="9"
          fill="none"
          className="stroke-red-600"
          strokeWidth="2.5"
          strokeLinecap="round"
          transform="rotate(-90 12 12)"
          pathLength={progress}
        />
      </svg>
      <span>{children}</span>
    </button>
  );
}
