import { useEffect, useRef, useState, type ChangeEvent } from "react";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { useSpringTransition } from "./presets";

const COLLAPSED = 48;
const EXPANDED = 256;

/**
 * Desktop search that starts as a 48px icon and expands into the full field
 * on click, focusing the input and adding a brand glow. It collapses again on
 * blur or Escape when the field is empty. Only the width is animated, on one
 * small element.
 */
export function DesktopSearch({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(value.length > 0);
  const inputRef = useRef<HTMLInputElement>(null);
  const transition = useSpringTransition();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  function collapseIfEmpty() {
    if (!value) setOpen(false);
  }

  return (
    <motion.div
      initial={false}
      animate={{ width: open ? EXPANDED : COLLAPSED }}
      transition={transition}
      className="relative hidden h-12 xl:block"
    >
      <motion.button
        type="button"
        aria-label="Open search"
        aria-hidden={open}
        tabIndex={open ? -1 : 0}
        onClick={() => setOpen(true)}
        animate={{ opacity: open ? 0 : 1, scale: open ? 0.8 : 1 }}
        transition={transition}
        className="absolute inset-0 flex size-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200 disabled:pointer-events-none"
        style={{ pointerEvents: open ? "none" : "auto" }}
      >
        <Search className="size-4" aria-hidden="true" />
      </motion.button>

      <motion.div
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        transition={transition}
        className="absolute inset-0"
        style={{ pointerEvents: open ? "auto" : "none" }}
      >
        <Search
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-neutral-500"
          aria-hidden="true"
        />
        <motion.input
          ref={inputRef}
          type="search"
          value={value}
          onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
          onBlur={collapseIfEmpty}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              if (!value) setOpen(false);
              inputRef.current?.blur();
            }
          }}
          placeholder="Search supplements…"
          aria-label="Search supplements or brands"
          animate={{
            boxShadow: open ? "0 0 0 4px rgba(20,184,166,0.18)" : "0 0 0 0px rgba(20,184,166,0)",
          }}
          transition={transition}
          className="h-full w-full rounded-full border border-brand-500 bg-white py-2.5 pr-4 pl-10 text-base outline-none focus:ring-2 focus:ring-brand-100 md:text-sm"
        />
      </motion.div>
    </motion.div>
  );
}
