import type { MouseEvent } from "react";

/**
 * Click handler that makes a whole product card open its product page in a new
 * tab. Clicks on a link or button inside the card are left to those controls.
 * The card's button must be a real link to the same page, with the product name
 * in its aria-label, so keyboard and screen-reader users reach it too.
 */
export function cardLinkHandler(url: string) {
  return (e: MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a, button")) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };
}
