"use client";
import { useCallback, useState } from "react";

/**
 * An uploaded photo that shows a shimmering placeholder until all of it has
 * arrived, instead of painting itself in strip by strip.
 */
export function Photo({
  src,
  alt,
  className = "",
  style,
  lazy = false,
}: {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  lazy?: boolean;
}) {
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  // A cached photo can finish before React is listening for its load event.
  const check = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) setState(img.naturalWidth ? "ready" : "failed");
  }, []);
  return (
    <span className={`photo ${state} ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={check}
        src={src}
        alt={alt}
        loading={lazy ? "lazy" : undefined}
        onLoad={() => setState("ready")}
        onError={() => setState("failed")}
      />
      {state === "failed" && (
        <span className="photo-failed">This photo couldn’t load.</span>
      )}
    </span>
  );
}
