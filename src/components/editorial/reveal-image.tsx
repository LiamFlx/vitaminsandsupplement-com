import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/**
 * <img> that fades and un-blurs in once its bytes are decoded, so product
 * media never pops in as a broken or half-painted frame. Also handles images
 * that finished loading before hydration (cached), which would otherwise
 * never fire onLoad and stay invisible.
 */
export function RevealImage({
  className = "",
  onLoad,
  onError,
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <img
      {...props}
      ref={ref}
      className={`img-reveal ${loaded ? "is-loaded" : ""} ${className}`}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        // Reveal on error too: the caller's fallback (placeholder or SVG) should show, not a blank card.
        setLoaded(true);
        onError?.(e);
      }}
    />
  );
}
