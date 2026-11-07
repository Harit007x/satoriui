"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { swallowPlaceholderLinks } from "./block-frame";
import { useBlockSystem, useSystemFade } from "./system-context";

/**
 * A non-interactive, scaled-down live render of a block in the current
 * system, for the blocks index. The block lays out at 1/scale of the frame's
 * width, so its container queries pick the desktop layout, and is then scaled
 * down. The parent sets the height and clips.
 *
 * Short blocks (a logo strip, a CTA) sit centred in the frame; blocks taller
 * than the frame start at the top, so their beginning is what shows.
 */
export function ScopedThumb({ children, scale = 0.5 }: { children: ReactNode; scale?: number }) {
  const { current } = useBlockSystem();
  const innerRef = useRef<HTMLDivElement>(null);
  const fadeRef = useSystemFade<HTMLDivElement>();
  // A transform does not change layout size, so measure the block and give it
  // a box of its scaled height for the centring to work with.
  const [height, setHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight * scale);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [scale]);

  return (
    <div
      inert
      aria-hidden="true"
      onClickCapture={swallowPlaceholderLinks}
      className={cn(
        // safe centre: centred while it fits, top-aligned once it overflows.
        "pointer-events-none flex h-full flex-col justify-center-safe bg-background p-4 text-foreground select-none",
        current.scopeClass,
      )}
    >
      <div ref={fadeRef} className="shrink-0" style={height === null ? undefined : { height }}>
        <div
          ref={innerRef}
          style={{ width: `${100 / scale}%`, transform: `scale(${scale})`, transformOrigin: "top left" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
